const express = require('express');
const studentRoutes = require('./student.routes');
const sessionRoutes = require('./session.routes');
const attendanceRoutes = require('./attendance.routes');
const chatRoutes = require('./chat.routes');

const router = express.Router();

// Health check endpoint
router.get('/health', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Linpack Club Backend API is running.',
    timestamp: new Date().toISOString(),
  });
});

// Feature routes
router.use('/students', studentRoutes);
router.use('/sessions', sessionRoutes);
router.use('/attendance', attendanceRoutes);
router.use('/chat', chatRoutes);

module.exports = router;
