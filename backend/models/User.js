const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { type: String, enum: ['Admin', 'Teacher', 'Student'], required: true },
  // Student specific fields
  rollNumber: { type: String, unique: true, sparse: true },
  className: { type: String },
}, { timestamps: true });

module.exports = mongoose.model('User', userSchema);
