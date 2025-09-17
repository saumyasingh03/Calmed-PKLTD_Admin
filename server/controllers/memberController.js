import cloudinary from "../config/cloudinary.js";
import Member from "../models/Member.js";
import fs from "fs";

// Upload new member
export const createMember = async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ msg: "No image uploaded" });

    // Upload image to Cloudinary
    const result = await cloudinary.uploader.upload(req.file.path, {
      folder: "team_members"
    });

    // Create member in DB
    const member = await Member.create({
      name: req.body.name,
      role: req.body.role,
      bio: req.body.bio,
      imageUrl: result.secure_url,
      public_id: result.public_id
    });

    fs.unlinkSync(req.file.path); // delete temp file
    res.json(member);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Get all members
export const getMembers = async (req, res) => {
  try {
    const members = await Member.find().sort({ createdAt: -1 });
    res.json(members);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Delete a member
export const deleteMember = async (req, res) => {
  try {
    const { id } = req.params;
    const member = await Member.findById(id);
    if (!member) return res.status(404).json({ msg: "Member not found" });

    await cloudinary.uploader.destroy(member.public_id);
    await member.deleteOne();

    res.json({ msg: "Member deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
