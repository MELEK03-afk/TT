// models/User.js
import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
  fullName: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  phone: { type: String },
  password: { type: String, required: true },
  role: {
    type: String,
    enum: ['client', 'Admin', 'Technician'],
    default: 'client',
  },
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.model('User', userSchema);
