import express from "express";
import multer from "multer";
import { createMember, getMembers, deleteMember } from "../controllers/memberController.js";

const router = express.Router();

// Multer setup
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, "uploads/"),
  filename: (req, file, cb) => cb(null, Date.now() + "-" + file.originalname)
});
const upload = multer({ storage });

// Routes
router.post("/create", upload.single("image"), createMember);
router.get("/", getMembers);
router.delete("/:id", deleteMember);

export default router;
