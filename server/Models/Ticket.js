// models/Complaint.js
import mongoose from 'mongoose';

const réclamationSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  email:{type:String, required: true},
  fullName:{type:String, required: true},
  priority:{type:String, required: true},
  phone:{type:Number, required: true},
  category:{type:String, required: true},
  type: {type: String,enum: ['Technique', 'Administrative'],required: true,},
  description: { type: String, required: true },
  status: {type: String,enum: [ 'En-cours','En-cour-de-resolue', 'Resolue'],default: 'En-cours',},
  attachmentUrl: { type: String },
  resolutionNote: { type: String },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now },
});

export default mongoose.model('Réclamation ', réclamationSchema);
