import express from "express";
import {
  getUserChats,
  createChat,
  getChatMessages
} from "../controllers/chatController.js";

const router = express.Router();

router.get("/user/:userId", getUserChats);
router.post("/", createChat);
router.get("/:chatId/messages", getChatMessages);

export default router;
