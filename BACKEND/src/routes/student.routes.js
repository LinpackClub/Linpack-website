const express = require('express');
const { uploadCsvMiddleware } = require('../middleware/upload.middleware');
const studentController = require('../controllers/student.controller');

const router = express.Router();

// POST /api/students/upload - Import students from CSV
router.post('/upload', uploadCsvMiddleware.single('file'), studentController.uploadStudentsCsv);

// GET /api/students - Fetch all students (supports ?registrationNumber= or ?search=)
router.get('/', studentController.getStudents);

// GET /api/students/reg/:registrationNumber - Fetch a student by registration number
router.get('/reg/:registrationNumber', studentController.getStudentByRegistrationNumber);

// GET /api/students/:id - Fetch a student by numeric ID
router.get('/:id', studentController.getStudentById);

module.exports = router;
