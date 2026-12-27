const AppError = require('../utils/appError');
const asyncHandler = require('../utils/asyncHandler');
const csvService = require('../services/csv.service');
const studentService = require('../services/student.service');

const uploadStudentsCsv = asyncHandler(async (req, res) => {
  if (!req.file) {
    throw new AppError('Please attach a CSV file using the form field name "file".', 400);
  }

  const filePath = req.file.path;
  const formatKey = (req.query.format || req.body?.format || 'default').trim();

  try {
    const parsed = await csvService.parseStudentCsv(filePath, formatKey);
    const dbResult = await studentService.importStudents(parsed.validStudents);

    const summary = {
      format: parsed.format,
      totalRows: parsed.totalRows,
      validRows: parsed.validStudents.length,
      insertedCount: dbResult.insertedStudents.length,
      alreadyExistingCount: dbResult.existingStudents.length,
      duplicateInFileCount: parsed.duplicateInFile.length,
      invalidRowCount: parsed.invalidRows.length,
    };

    const parts = [];
    if (summary.insertedCount > 0) {
      parts.push(`${summary.insertedCount} new student(s) imported`);
    }
    if (summary.alreadyExistingCount > 0) {
      parts.push(`${summary.alreadyExistingCount} already existed (skipped)`);
    }
    if (summary.duplicateInFileCount > 0) {
      parts.push(`${summary.duplicateInFileCount} duplicate row(s) in file skipped`);
    }
    if (summary.invalidRowCount > 0) {
      parts.push(`${summary.invalidRowCount} invalid row(s) skipped`);
    }

    const message =
      parts.length > 0
        ? `CSV processed successfully: ${parts.join(', ')}.`
        : 'CSV processed successfully.';

    const statusCode = summary.insertedCount > 0 ? 201 : 200;

    res.status(statusCode).json({
      success: true,
      message,
      data: {
        summary,
        students: dbResult.students,
        insertedStudents: dbResult.insertedStudents,
        existingStudents: dbResult.existingStudents,
        duplicateInFile: parsed.duplicateInFile,
        invalidRows: parsed.invalidRows,
      },
    });
  } finally {
    // Always remove the temporary uploaded file after processing
    await csvService.deleteFileSafe(filePath);
  }
});

const getStudents = asyncHandler(async (req, res) => {
  const { registrationNumber, search } = req.query;
  const students = await studentService.getAllStudents({ registrationNumber, search });

  res.status(200).json({
    success: true,
    count: students.length,
    data: students,
  });
});

const getStudentById = asyncHandler(async (req, res) => {
  const student = await studentService.getStudentById(req.params.id);

  res.status(200).json({
    success: true,
    data: student,
  });
});

const getStudentByRegistrationNumber = asyncHandler(async (req, res) => {
  const student = await studentService.getStudentByRegistrationNumber(
    req.params.registrationNumber
  );

  res.status(200).json({
    success: true,
    data: student,
  });
});

module.exports = {
  uploadStudentsCsv,
  getStudents,
  getStudentById,
  getStudentByRegistrationNumber,
};
