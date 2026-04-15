const mongoose = require('mongoose');

const feesSchema = new mongoose.Schema({
  student: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  amount: { type: Number, required: true },
  dueDate: { type: Date, required: true },
  status: { type: String, enum: ['Paid', 'Unpaid'], default: 'Unpaid' },
  paymentDate: { type: Date }
}, { timestamps: true });

module.exports = mongoose.model('Fees', feesSchema);
