const prisma = require('../config/prisma');
const AppError = require('../utils/appError');
const { parsePositiveInt, parseNonEmptyString } = require('../utils/validators');

/**
 * Persists validated student records from CSV parsing without creating duplicates.
 * Uses a transaction so checking existing records and inserting new ones stay consistent.
 */
async function importStudents(validStudents) {
  const incomingRegNumbers = validStudents.map((s) => s.registrationNumber);

  const result = await prisma.$transaction(async (tx) => {
    const existingRecords = await tx.student.findMany({
      where: {
        registrationNumber: {
          in: incomingRegNumbers,
        },
      },
      orderBy: { registrationNumber: 'asc' },
    });

    const existingSet = new Set(existingRecords.map((s) => s.registrationNumber.toLowerCase()));
    const newStudents = validStudents.filter(
      (s) => !existingSet.has(s.registrationNumber.toLowerCase())
    );

    let insertedStudents = [];
    if (newStudents.length > 0) {
      await tx.student.createMany({
        data: newStudents,
        skipDuplicates: true,
      });

      insertedStudents = await tx.student.findMany({
        where: {
          registrationNumber: {
            in: newStudents.map((s) => s.registrationNumber),
          },
        },
        orderBy: { registrationNumber: 'asc' },
      });
    }

    const allMatchedStudents = [...insertedStudents, ...existingRecords].sort((a, b) =>
      a.registrationNumber.localeCompare(b.registrationNumber)
    );

    return {
      insertedStudents,
      existingStudents: existingRecords,
      students: allMatchedStudents,
    };
  });

  return result;
}

/**
 * Fetches all students, optionally filtered by exact registrationNumber or partial search text.
 */
async function getAllStudents({ registrationNumber, search } = {}) {
  const where = {};

  if (registrationNumber && registrationNumber.trim()) {
    where.registrationNumber = {
      equals: registrationNumber.trim(),
      mode: 'insensitive',
    };
  } else if (search && search.trim()) {
    const term = search.trim();
    where.OR = [
      { registrationNumber: { contains: term, mode: 'insensitive' } },
      { name: { contains: term, mode: 'insensitive' } },
      { email: { contains: term, mode: 'insensitive' } },
    ];
  }

  return prisma.student.findMany({
    where,
    orderBy: { registrationNumber: 'asc' },
  });
}

async function getStudentById(id) {
  const studentId = parsePositiveInt(id, 'student id');
  const student = await prisma.student.findUnique({
    where: { id: studentId },
  });

  if (!student) {
    throw new AppError(`Student with id ${studentId} not found.`, 404);
  }

  return student;
}

async function getStudentByRegistrationNumber(registrationNumber) {
  const regNo = parseNonEmptyString(registrationNumber, 'registrationNumber', 64);
  const student = await prisma.student.findFirst({
    where: {
      registrationNumber: {
        equals: regNo,
        mode: 'insensitive',
      },
    },
  });

  if (!student) {
    throw new AppError(`Student with registration number "${regNo}" not found.`, 404);
  }

  return student;
}

module.exports = {
  importStudents,
  getAllStudents,
  getStudentById,
  getStudentByRegistrationNumber,
};
