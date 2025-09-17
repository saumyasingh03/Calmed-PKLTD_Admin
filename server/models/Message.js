import mongoose from 'mongoose';

const messageSchema = new mongoose.Schema({
  chatId: { type: mongoose.Schema.Types.ObjectId, ref: 'Chat' },
  senderId: String,
  senderName: String,
  content: String,
  type: { type: String, enum: ['text', 'image', 'file', 'system'], default: 'text' },
  timestamp: { type: Date, default: Date.now },
  readBy: [String],
  editedAt: Date
});

const Message = mongoose.model('Message', messageSchema);
export default Message;
