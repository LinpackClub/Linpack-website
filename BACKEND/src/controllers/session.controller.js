const asyncHandler = require('../utils/asyncHandler');
const sessionService = require('../services/session.service');

const createSession = asyncHandler(async (req, res) => {
  const session = await sessionService.createSession(req.body || {});

  res.status(201).json({
    success: true,
    message: 'Attendance session created successfully.',
    data: session,
  });
});

const getSessions = asyncHandler(async (req, res) => {
  const sessions = await sessionService.getAllSessions();

  res.status(200).json({
    success: true,
    count: sessions.length,
    data: sessions,
  });
});

const getSessionById = asyncHandler(async (req, res) => {
  const session = await sessionService.getSessionById(req.params.id);

  res.status(200).json({
    success: true,
    data: session,
  });
});

module.exports = {
  createSession,
  getSessions,
  getSessionById,
};
