const mongoose = require('mongoose');

const subjectSchema = new mongoose.Schema({
  name: { type: String, required: true },
  className: { type: String, required: true }, // e.g., "Class 10"
  teacher: { type: mongoose.Schema.Types.ObjectId, ref: 'User' } // Assigned teacher
}, { timestamps: true });

module.exports = mongoose.model('Subject', subjectSchema);
