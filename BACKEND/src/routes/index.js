const express = require('express');
const studentRoutes = require('./student.routes');
const sessionRoutes = require('./session.routes');
const attendanceRoutes = require('./attendance.routes');

const router = express.Router();

// Health check endpoint
router.get('/health', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Linpack Club Attendance API is running.',
    timestamp: new Date().toISOString(),
  });
});

// Feature routes
router.use('/students', studentRoutes);
router.use('/sessions', sessionRoutes);
router.use('/attendance', attendanceRoutes);

module.exports = router;
