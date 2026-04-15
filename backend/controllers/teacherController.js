const Subject = require('../models/Subject');
const Attendance = require('../models/Attendance');
const Marks = require('../models/Marks');

const getAssignedSubjects = async (req, res) => {
  try {
    const subjects = await Subject.find({ teacher: req.user._id });
    res.json(subjects);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const markAttendance = async (req, res) => {
  const { studentId, subjectId, date, status } = req.body;
  try {
    const attendance = await Attendance.create({
      student: studentId,
      subject: subjectId,
      date,
      status
    });
    res.status(201).json({ message: 'Attendance marked', attendance });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const uploadMarks = async (req, res) => {
  const { studentId, subjectId, marksObtained, totalMarks } = req.body;
  try {
    const marks = await Marks.create({
      student: studentId,
      subject: subjectId,
      marksObtained,
      totalMarks
    });
    res.status(201).json({ message: 'Marks uploaded', marks });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getAssignedSubjects, markAttendance, uploadMarks };
