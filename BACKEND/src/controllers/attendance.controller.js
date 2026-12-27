const asyncHandler = require('../utils/asyncHandler');
const attendanceService = require('../services/attendance.service');

const markAttendance = asyncHandler(async (req, res) => {
  const result = await attendanceService.markAttendance(req.body || {});
  const isCreated = result.action === 'created';

  res.status(isCreated ? 201 : 200).json({
    success: true,
    message: isCreated
      ? 'Attendance marked successfully.'
      : 'Existing attendance record updated successfully.',
    action: result.action,
    data: result.attendance,
  });
});

const markBulkAttendance = asyncHandler(async (req, res) => {
  const result = await attendanceService.markBulkAttendance(req.body || {});

  res.status(200).json({
    success: true,
    message: `Bulk attendance saved: ${result.createdCount} created, ${result.updatedCount} updated.`,
    data: result,
  });
});

const checkIn = asyncHandler(async (req, res) => {
  const record = await attendanceService.checkInStudent(req.body || {});

  res.status(200).json({
    success: true,
    message: 'Student checked in successfully.',
    data: record,
  });
});

const checkOut = asyncHandler(async (req, res) => {
  const record = await attendanceService.checkOutStudent(req.body || {});

  res.status(200).json({
    success: true,
    message: 'Student checked out successfully.',
    data: record,
  });
});

const getStudentHistory = asyncHandler(async (req, res) => {
  const history = await attendanceService.getStudentAttendanceHistory(req.params.id);

  res.status(200).json({
    success: true,
    data: history,
  });
});

const getStudentHistoryByRegNo = asyncHandler(async (req, res) => {
  const history = await attendanceService.getStudentAttendanceHistoryByRegNo(
    req.params.registrationNumber
  );

  res.status(200).json({
    success: true,
    data: history,
  });
});

const getSessionAttendance = asyncHandler(async (req, res) => {
  const result = await attendanceService.getSessionAttendance(req.params.id);

  res.status(200).json({
    success: true,
    data: result,
  });
});

const getSessionReport = asyncHandler(async (req, res) => {
  const report = await attendanceService.getSessionReport(req.params.id);

  res.status(200).json({
    success: true,
    data: report,
  });
});

module.exports = {
  markAttendance,
  markBulkAttendance,
  checkIn,
  checkOut,
  getStudentHistory,
  getStudentHistoryByRegNo,
  getSessionAttendance,
  getSessionReport,
};
