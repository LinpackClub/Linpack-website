const prisma = require('../config/prisma');
const AppError = require('../utils/appError');
const {
  parsePositiveInt,
  parseAttendanceStatus,
  parseOptionalTimestamp,
  formatDateOnly,
  calculatePercentage,
} = require('../utils/validators');
const { getStudentById, getStudentByRegistrationNumber } = require('./student.service');
const { serializeSession } = require('./session.service');

async function ensureStudentExists(studentId) {
  const student = await prisma.student.findUnique({ where: { id: studentId } });
  if (!student) {
    throw new AppError(`Student with id ${studentId} not found.`, 404);
  }
  return student;
}

async function ensureSessionExists(sessionId) {
  const session = await prisma.session.findUnique({ where: { id: sessionId } });
  if (!session) {
    throw new AppError(`Session with id ${sessionId} not found.`, 404);
  }
  return session;
}

function serializeAttendance(record) {
  const result = {
    id: record.id,
    studentId: record.studentId,
    sessionId: record.sessionId,
    status: record.status,
    checkInTime: record.checkInTime,
    checkOutTime: record.checkOutTime,
    createdAt: record.createdAt,
    updatedAt: record.updatedAt,
  };

  if (record.student) {
    result.student = record.student;
  }

  if (record.session) {
    result.session = {
      id: record.session.id,
      sessionName: record.session.sessionName,
      date: formatDateOnly(record.session.date),
      startTime: record.session.startTime,
      endTime: record.session.endTime,
    };
  }

  return result;
}

/**
 * Marks individual attendance or updates an existing record for (studentId, sessionId).
 */
async function markAttendance(payload) {
  const studentId = parsePositiveInt(payload.studentId, 'studentId');
  const sessionId = parsePositiveInt(payload.sessionId, 'sessionId');
  const status = parseAttendanceStatus(payload.status, 'status');
  const hasCheckInField = Object.prototype.hasOwnProperty.call(payload, 'checkInTime');
  const hasCheckOutField = Object.prototype.hasOwnProperty.call(payload, 'checkOutTime');
  const parsedCheckIn = hasCheckInField
    ? parseOptionalTimestamp(payload.checkInTime, 'checkInTime')
    : undefined;
  const parsedCheckOut = hasCheckOutField
    ? parseOptionalTimestamp(payload.checkOutTime, 'checkOutTime')
    : undefined;

  await ensureStudentExists(studentId);
  await ensureSessionExists(sessionId);

  const existing = await prisma.attendance.findUnique({
    where: {
      studentId_sessionId: { studentId, sessionId },
    },
  });

  // Resolve effective timestamps for validation
  let nextCheckIn = parsedCheckIn !== undefined ? parsedCheckIn : existing?.checkInTime || null;
  let nextCheckOut = parsedCheckOut !== undefined ? parsedCheckOut : existing?.checkOutTime || null;

  // If explicitly correcting status to ABSENT without providing timestamps, clear old check-in/out times
  if (status === 'ABSENT' && !hasCheckInField && !hasCheckOutField) {
    nextCheckIn = null;
    nextCheckOut = null;
  }

  if (nextCheckOut && !nextCheckIn) {
    throw new AppError('checkOutTime cannot be set without a checkInTime.', 400);
  }

  if (nextCheckIn && nextCheckOut && nextCheckOut < nextCheckIn) {
    throw new AppError('checkOutTime cannot be earlier than checkInTime.', 400);
  }

  const record = await prisma.attendance.upsert({
    where: {
      studentId_sessionId: { studentId, sessionId },
    },
    create: {
      studentId,
      sessionId,
      status,
      checkInTime: nextCheckIn,
      checkOutTime: nextCheckOut,
    },
    update: {
      status,
      checkInTime: nextCheckIn,
      checkOutTime: nextCheckOut,
    },
    include: {
      student: true,
      session: true,
    },
  });

  return {
    action: existing ? 'updated' : 'created',
    attendance: serializeAttendance(record),
  };
}

/**
 * Marks attendance for multiple students in a single atomic transaction.
 */
async function markBulkAttendance(payload) {
  const sessionId = parsePositiveInt(payload.sessionId, 'sessionId');

  if (!Array.isArray(payload.records) || payload.records.length === 0) {
    throw new AppError('records must be a non-empty array of { studentId, status } items.', 400);
  }

  const normalizedRecords = [];
  const seenStudentIds = new Set();
  const duplicateStudentIds = [];

  payload.records.forEach((entry, index) => {
    if (!entry || typeof entry !== 'object') {
      throw new AppError(`records[${index}] must be an object with studentId and status.`, 400);
    }

    const studentId = parsePositiveInt(entry.studentId, `records[${index}].studentId`);
    const status = parseAttendanceStatus(entry.status, `records[${index}].status`);

    if (seenStudentIds.has(studentId)) {
      duplicateStudentIds.push(studentId);
    } else {
      seenStudentIds.add(studentId);
      normalizedRecords.push({ studentId, status });
    }
  });

  if (duplicateStudentIds.length > 0) {
    throw new AppError(
      'Duplicate studentId entries found in bulk attendance request.',
      400,
      { duplicateStudentIds: [...new Set(duplicateStudentIds)] }
    );
  }

  await ensureSessionExists(sessionId);

  const studentIds = normalizedRecords.map((r) => r.studentId);
  const existingStudents = await prisma.student.findMany({
    where: { id: { in: studentIds } },
    select: { id: true },
  });

  const validStudentIdSet = new Set(existingStudents.map((s) => s.id));
  const missingStudentIds = studentIds.filter((id) => !validStudentIdSet.has(id));

  if (missingStudentIds.length > 0) {
    throw new AppError(
      'One or more students specified in bulk attendance do not exist.',
      404,
      { missingStudentIds }
    );
  }

  const result = await prisma.$transaction(async (tx) => {
    const existingAttendances = await tx.attendance.findMany({
      where: {
        sessionId,
        studentId: { in: studentIds },
      },
      select: { studentId: true, checkInTime: true, checkOutTime: true },
    });

    const existingMap = new Map(existingAttendances.map((a) => [a.studentId, a]));

    let createdCount = 0;
    let updatedCount = 0;
    const savedRecords = [];

    for (const item of normalizedRecords) {
      const existing = existingMap.get(item.studentId);
      const keepTimestamps = item.status === 'PRESENT' && existing;

      const saved = await tx.attendance.upsert({
        where: {
          studentId_sessionId: {
            studentId: item.studentId,
            sessionId,
          },
        },
        create: {
          studentId: item.studentId,
          sessionId,
          status: item.status,
          checkInTime: null,
          checkOutTime: null,
        },
        update: {
          status: item.status,
          checkInTime: keepTimestamps ? existing.checkInTime : null,
          checkOutTime: keepTimestamps ? existing.checkOutTime : null,
        },
        include: {
          student: true,
        },
      });

      if (existing) {
        updatedCount += 1;
      } else {
        createdCount += 1;
      }

      savedRecords.push(serializeAttendance(saved));
    }

    return {
      sessionId,
      totalProcessed: savedRecords.length,
      createdCount,
      updatedCount,
      records: savedRecords,
    };
  });

  return result;
}

/**
 * Records student check-in time for a session. Prevents duplicate check-ins.
 */
async function checkInStudent(payload) {
  const studentId = parsePositiveInt(payload.studentId, 'studentId');
  const sessionId = parsePositiveInt(payload.sessionId, 'sessionId');
  const checkInTime =
    parseOptionalTimestamp(payload.checkInTime, 'checkInTime') || new Date();

  await ensureStudentExists(studentId);
  await ensureSessionExists(sessionId);

  const existing = await prisma.attendance.findUnique({
    where: {
      studentId_sessionId: { studentId, sessionId },
    },
  });

  if (existing && existing.checkInTime) {
    throw new AppError('Student has already checked in for this session.', 409, {
      existingCheckInTime: existing.checkInTime,
    });
  }

  const record = await prisma.attendance.upsert({
    where: {
      studentId_sessionId: { studentId, sessionId },
    },
    create: {
      studentId,
      sessionId,
      status: 'PRESENT',
      checkInTime,
      checkOutTime: null,
    },
    update: {
      status: 'PRESENT',
      checkInTime,
    },
    include: {
      student: true,
      session: true,
    },
  });

  return serializeAttendance(record);
}

/**
 * Records student check-out time for a session. Disallows check-out before check-in.
 */
async function checkOutStudent(payload) {
  const studentId = parsePositiveInt(payload.studentId, 'studentId');
  const sessionId = parsePositiveInt(payload.sessionId, 'sessionId');
  const checkOutTime =
    parseOptionalTimestamp(payload.checkOutTime, 'checkOutTime') || new Date();

  await ensureStudentExists(studentId);
  await ensureSessionExists(sessionId);

  const existing = await prisma.attendance.findUnique({
    where: {
      studentId_sessionId: { studentId, sessionId },
    },
  });

  if (!existing || !existing.checkInTime) {
    throw new AppError('Cannot check out before checking in for this session.', 400);
  }

  if (existing.checkOutTime) {
    throw new AppError('Student has already checked out for this session.', 409, {
      existingCheckOutTime: existing.checkOutTime,
    });
  }

  if (checkOutTime < existing.checkInTime) {
    throw new AppError('Check-out time cannot be earlier than check-in time.', 400, {
      checkInTime: existing.checkInTime,
      checkOutTime,
    });
  }

  const record = await prisma.attendance.update({
    where: {
      studentId_sessionId: { studentId, sessionId },
    },
    data: {
      checkOutTime,
    },
    include: {
      student: true,
      session: true,
    },
  });

  return serializeAttendance(record);
}

async function buildStudentHistory(student) {
  const records = await prisma.attendance.findMany({
    where: { studentId: student.id },
    include: {
      session: true,
    },
    orderBy: [{ session: { date: 'desc' } }, { session: { startTime: 'desc' } }],
  });

  const totalPresent = records.filter((r) => r.status === 'PRESENT').length;
  const totalAbsent = records.filter((r) => r.status === 'ABSENT').length;
  const totalSessionsRecorded = records.length;

  return {
    student,
    summary: {
      totalSessionsRecorded,
      totalPresent,
      totalAbsent,
      attendancePercentage: calculatePercentage(totalPresent, totalSessionsRecorded),
    },
    records: records.map(serializeAttendance),
  };
}

async function getStudentAttendanceHistory(studentIdParam) {
  const student = await getStudentById(studentIdParam);
  return buildStudentHistory(student);
}

async function getStudentAttendanceHistoryByRegNo(registrationNumber) {
  const student = await getStudentByRegistrationNumber(registrationNumber);
  return buildStudentHistory(student);
}

async function getSessionAttendance(sessionIdParam) {
  const sessionId = parsePositiveInt(sessionIdParam, 'session id');
  const session = await ensureSessionExists(sessionId);

  const records = await prisma.attendance.findMany({
    where: { sessionId },
    include: {
      student: true,
    },
    orderBy: {
      student: {
        registrationNumber: 'asc',
      },
    },
  });

  return {
    session: serializeSession(session),
    totalRecords: records.length,
    records: records.map(serializeAttendance),
  };
}

async function getSessionReport(sessionIdParam) {
  const sessionId = parsePositiveInt(sessionIdParam, 'session id');
  const session = await ensureSessionExists(sessionId);

  const [totalStudents, records] = await Promise.all([
    prisma.student.count(),
    prisma.attendance.findMany({
      where: { sessionId },
      include: {
        student: true,
      },
      orderBy: {
        student: {
          registrationNumber: 'asc',
        },
      },
    }),
  ]);

  const presentCount = records.filter((r) => r.status === 'PRESENT').length;
  const absentCount = records.filter((r) => r.status === 'ABSENT').length;
  const totalMarked = records.length;
  const unmarkedCount = Math.max(0, totalStudents - totalMarked);

  return {
    session: serializeSession(session),
    summary: {
      totalStudents,
      totalMarked,
      presentCount,
      absentCount,
      unmarkedCount,
      attendancePercentage: calculatePercentage(presentCount, totalMarked),
      overallAttendancePercentage: calculatePercentage(presentCount, totalStudents),
    },
    records: records.map(serializeAttendance),
  };
}

module.exports = {
  markAttendance,
  markBulkAttendance,
  checkInStudent,
  checkOutStudent,
  getStudentAttendanceHistory,
  getStudentAttendanceHistoryByRegNo,
  getSessionAttendance,
  getSessionReport,
};
