import express from "express";
import multer from "multer";
import { uploadDocument, getDocuments, deleteDocument } from "../controllers/documentController.js";

const router = express.Router();

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, "uploads/"),
  filename: (req, file, cb) => cb(null, Date.now() + "-" + file.originalname)
});
const upload = multer({ storage });

router.post("/upload", upload.single("file"), uploadDocument);
router.get("/", getDocuments); // <-- GET request ke liye
router.delete("/:id", deleteDocument);

export default router;