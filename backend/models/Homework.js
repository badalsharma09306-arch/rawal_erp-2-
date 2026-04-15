const mongoose = require('mongoose');

const homeworkSchema = new mongoose.Schema({
  subject: { type: mongoose.Schema.Types.ObjectId, ref: 'Subject', required: true },
  title: { type: String, required: true },
  description: { type: String },
  dueDate: { type: Date, required: true },
}, { timestamps: true });

module.exports = mongoose.model('Homework', homeworkSchema);
