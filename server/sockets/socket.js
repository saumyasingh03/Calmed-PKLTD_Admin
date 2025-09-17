import { Server } from "socket.io";
import Message from "../models/Message.js"; // Adjust the path if needed

export const initializeSocket = (server) => {
  const io = new Server(server, {
    cors: {
      origin: "http://localhost:5173", // Replace with your frontend domain
      methods: ["GET", "POST"]
    }
  });

  io.on("connection", (socket) => {
    console.log("🔌 New client connected:", socket.id);

    // Join chat room
    socket.on("join-room", async ({ chatId }) => {
      socket.join(chatId);
      const messages = await Message.find({ chatId }).sort({ timestamp: 1 });
      socket.emit("chat-history", messages);
    });

    // Handle sending a message
    socket.on("send-message", async (msg) => {
      const newMessage = await Message.create(msg);
      io.to(msg.chatId).emit("receive-message", newMessage);
    });

    // Disconnect
    socket.on("disconnect", () => {
      console.log("❌ Client disconnected:", socket.id);
    });
  });

  return io;
};
