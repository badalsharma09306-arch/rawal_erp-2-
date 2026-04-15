const express = require('express');
const router = express.Router();
const { getAssignedSubjects, markAttendance, uploadMarks } = require('../controllers/teacherController');
const { protect, teacher } = require('../middleware/authMiddleware');

router.get('/subjects', protect, teacher, getAssignedSubjects);
router.post('/attendance', protect, teacher, markAttendance);
router.post('/marks', protect, teacher, uploadMarks);

module.exports = router;
