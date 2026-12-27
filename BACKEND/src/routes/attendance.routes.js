const express = require('express');
const attendanceController = require('../controllers/attendance.controller');

const router = express.Router();

// POST /api/attendance/mark - Mark or correct individual attendance
router.post('/mark', attendanceController.markAttendance);

// POST /api/attendance/bulk - Mark attendance for multiple students atomically
router.post('/bulk', attendanceController.markBulkAttendance);

// POST /api/attendance/check-in - Record student check-in time
router.post('/check-in', attendanceController.checkIn);

// POST /api/attendance/check-out - Record student check-out time
router.post('/check-out', attendanceController.checkOut);

// GET /api/attendance/student/reg/:registrationNumber - Attendance history by registration number
router.get('/student/reg/:registrationNumber', attendanceController.getStudentHistoryByRegNo);

// GET /api/attendance/student/:id - Complete attendance history for a student ID
router.get('/student/:id', attendanceController.getStudentHistory);

// GET /api/attendance/session/:id - All attendance records for a session
router.get('/session/:id', attendanceController.getSessionAttendance);

// GET /api/attendance/report/:id - Session-wise attendance report
router.get('/report/:id', attendanceController.getSessionReport);

module.exports = router;
