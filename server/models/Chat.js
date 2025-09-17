import mongoose from "mongoose";

const chatSchema = new mongoose.Schema({
  name: String,
  type: { type: String, enum: ['direct', 'group', 'channel'], required: true },
  participants: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
  lastMessage: {
    id: String,
    content: String,
    senderId: String,
    timestamp: String
  },
  unreadCount: { type: Number, default: 0 }
}, { timestamps: true });

export default mongoose.model("Chat", chatSchema);
