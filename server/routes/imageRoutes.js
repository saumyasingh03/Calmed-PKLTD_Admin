import express from "express";
import multer from "multer";
import { uploadImage, getAllImages, deleteImage } from "../controllers/imageController.js";

const router = express.Router();
const upload = multer({ dest: "uploads/" }); 

// Routes
router.post("/upload", upload.single("image"), uploadImage);
router.get("/", getAllImages);
router.delete("/:id", deleteImage);

export default router;
