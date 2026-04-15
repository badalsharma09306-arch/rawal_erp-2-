const express = require('express');
const router = express.Router();
const { getMyAttendance, getMyMarks, getMyFees, getAnnouncements } = require('../controllers/studentController');
const { protect } = require('../middleware/authMiddleware'); // Student access is implicit if protected, but we can verify role = Student if strict

const studentOnly = (req, res, next) => {
  if (req.user && req.user.role === 'Student') {
    next();
  } else {
    res.status(401).json({ message: 'Not authorized as a Student' });
  }
};

router.get('/attendance', protect, studentOnly, getMyAttendance);
router.get('/marks', protect, studentOnly, getMyMarks);
router.get('/fees', protect, studentOnly, getMyFees);
router.get('/announcements', protect, getAnnouncements); // All users

module.exports = router;
