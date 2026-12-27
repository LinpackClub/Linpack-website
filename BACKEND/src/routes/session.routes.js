const express = require('express');
const sessionController = require('../controllers/session.controller');

const router = express.Router();

// POST /api/sessions - Create an attendance session
router.post('/', sessionController.createSession);

// GET /api/sessions - Fetch all attendance sessions
router.get('/', sessionController.getSessions);

// GET /api/sessions/:id - Fetch a single session by ID
router.get('/:id', sessionController.getSessionById);

module.exports = router;
