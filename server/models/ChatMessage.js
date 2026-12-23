import mongoose from 'mongoose';

const chatMessageSchema = new mongoose.Schema({
  sectorId: { type: String, required: true, enum: ['cubs', 'lions', 'beginners', 'advanced', 'rovers'] },
  senderId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  senderName: { type: String, required: true, maxlength: 80 },
  role: { type: String, required: true, enum: ['member', 'leader'] },
  text: { type: String, required: true, minlength: 1, maxlength: 500 },
}, { timestamps: true });

chatMessageSchema.index({ sectorId: 1, createdAt: -1 });

export default mongoose.models.ChatMessage || mongoose.model('ChatMessage', chatMessageSchema);