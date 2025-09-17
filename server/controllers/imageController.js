import cloudinary from "../config/cloudinary.js";
import Gallery from "../models/Gallery.js"; // Gallery model imported hai

export const uploadImage = async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ msg: "No file uploaded" });

    const result = await cloudinary.uploader.upload(req.file.path, {
      folder: "calmed_gallery"
    });

    const newImage = await Gallery.create({
      title: req.body.title, // <-- Frontend se jo title aayega wo yahan save hoga
      url: result.secure_url,
      public_id: result.public_id
    });

    res.json(newImage);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const getAllImages = async (req, res) => {
  try {
    // Yahan Image.find() ki jagah Gallery.find() use karo
    const images = await Gallery.find().sort({ uploadedAt: -1 });
    res.json(images);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const deleteImage = async (req, res) => {
  try {
    const { id } = req.params;
    // Yahan Image.findById() ki jagah Gallery.findById() use karo
    const image = await Gallery.findById(id);
    if (!image) return res.status(404).json({ msg: "Image not found" });

    await cloudinary.uploader.destroy(image.public_id);
    await image.deleteOne();

    res.json({ msg: "Image deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};