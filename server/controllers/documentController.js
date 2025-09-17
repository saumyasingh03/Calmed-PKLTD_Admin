import cloudinary from "../config/cloudinary.js";
import Document from "../models/Document.js";
import fs from "fs";

export const uploadDocument = async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ msg: "No document uploaded" });

    const result = await cloudinary.uploader.upload(req.file.path, {
      folder: "resources",
      resource_type: "raw"
    });

    const doc = await Document.create({
      title: req.body.title,
      fileUrl: result.secure_url, // <-- Yahan fileUrl save kar rahe hain
      public_id: result.public_id
    });

    fs.unlinkSync(req.file.path);
    res.json(doc);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const getDocuments = async (req, res) => {
  try {
    const docs = await Document.find().sort({ createdAt: -1 });
    res.json(docs);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const deleteDocument = async (req, res) => {
  try {
    const { id } = req.params;
    const doc = await Document.findById(id);
    if (!doc) return res.status(404).json({ msg: "Document not found" });

    await cloudinary.uploader.destroy(doc.public_id, { resource_type: "raw" });
    await doc.deleteOne();

    res.json({ msg: "Document deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};