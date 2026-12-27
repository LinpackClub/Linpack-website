const prisma = require('../config/prisma');
const AppError = require('../utils/appError');
const {
  parsePositiveInt,
  parseNonEmptyString,
  parseDateOnly,
  formatDateOnly,
  parseTimeString,
  timeToMinutes,
} = require('../utils/validators');

function serializeSession(session) {
  if (!session) return null;
  const serialized = {
    id: session.id,
    sessionName: session.sessionName,
    date: formatDateOnly(session.date),
    startTime: session.startTime,
    endTime: session.endTime,
    createdAt: session.createdAt,
  };

  if (session._count) {
    serialized.attendanceCount = session._count.attendances;
  }

  return serialized;
}

async function createSession(payload) {
  const sessionName = parseNonEmptyString(payload.sessionName, 'sessionName', 150);
  const date = parseDateOnly(payload.date, 'date');
  const startTime = parseTimeString(payload.startTime, 'startTime');
  const endTime = parseTimeString(payload.endTime, 'endTime');

  if (timeToMinutes(endTime) <= timeToMinutes(startTime)) {
    throw new AppError('endTime must be later than startTime.', 400);
  }

  const session = await prisma.session.create({
    data: {
      sessionName,
      date,
      startTime,
      endTime,
    },
  });

  return serializeSession(session);
}

async function getAllSessions() {
  const sessions = await prisma.session.findMany({
    include: {
      _count: {
        select: { attendances: true },
      },
    },
    orderBy: [{ date: 'desc' }, { startTime: 'desc' }, { id: 'desc' }],
  });

  return sessions.map(serializeSession);
}

async function getSessionById(id) {
  const sessionId = parsePositiveInt(id, 'session id');
  const session = await prisma.session.findUnique({
    where: { id: sessionId },
    include: {
      _count: {
        select: { attendances: true },
      },
    },
  });

  if (!session) {
    throw new AppError(`Session with id ${sessionId} not found.`, 404);
  }

  return serializeSession(session);
}

module.exports = {
  createSession,
  getAllSessions,
  getSessionById,
  serializeSession,
};
