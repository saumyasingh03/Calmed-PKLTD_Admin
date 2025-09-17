import Chat from "../models/Chat.js";
import Message from "../models/Message.js";
import User from "../models/User.js";

export const getUserChats = async (req, res) => {
  try {
    const userId = req.params.userId;
    const chats = await Chat.find({ participants: userId }).populate('participants');
    res.json(chats);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const createChat = async (req, res) => {
  try {
    const { participants, name, type } = req.body;
    const newChat = new Chat({ name, type, participants });
    await newChat.save();
    res.status(201).json(newChat);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const getChatMessages = async (req, res) => {
  try {
    const messages = await Message.find({ chatId: req.params.chatId });
    res.json(messages);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
