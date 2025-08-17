// models/Notification.js
import mongoose from 'mongoose';

const notificationSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  complaint: { type: mongoose.Schema.Types.ObjectId, ref: 'Complaint' },
  type: { type: String, enum: ['Email', 'SMS'], required: true },
  message: { type: String, required: true },
  status: { type: String, enum: ['Sent', 'Failed'], default: 'Sent' },
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.model('Notification', notificationSchema);
