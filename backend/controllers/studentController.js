const Attendance = require('../models/Attendance');
const Marks = require('../models/Marks');
const Fees = require('../models/Fees');
const Announcement = require('../models/Announcement');

const getMyAttendance = async (req, res) => {
  try {
    const attendance = await Attendance.find({ student: req.user._id }).populate('subject', 'name');
    res.json(attendance);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getMyMarks = async (req, res) => {
  try {
    const marks = await Marks.find({ student: req.user._id }).populate('subject', 'name');
    res.json(marks);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getMyFees = async (req, res) => {
  try {
    const fees = await Fees.find({ student: req.user._id });
    res.json(fees);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getAnnouncements = async (req, res) => {
  try {
    const announcements = await Announcement.find({ targetAudience: { $in: ['All', 'Students'] } });
    res.json(announcements);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getMyAttendance, getMyMarks, getMyFees, getAnnouncements };
