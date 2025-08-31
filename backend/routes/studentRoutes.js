import express from "express";
import Student from "../models/Student.js";
import { authMiddleware } from "../middleware/authMiddleware.js";

const router = express.Router();

// Get all students (protected)
router.get("/", authMiddleware, async (req, res) => {
  try {
    const students = await Student.find();
    res.json(students);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;
