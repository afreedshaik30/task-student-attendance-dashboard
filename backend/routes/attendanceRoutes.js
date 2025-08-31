import express from "express";
import Attendance from "../models/Attendance.js";
import { authMiddleware } from "../middleware/authMiddleware.js"; // ⬅ import here

const router = express.Router();

// Submit attendance (protected)
router.post("/", authMiddleware, async (req, res) => {
  try {
    const { records, classId } = req.body;
    const attendanceDocs = records.map((r) => ({
      studentId: r.studentId,
      status: r.status,
      classId,
    }));
    await Attendance.insertMany(attendanceDocs);
    res.json({ message: "Attendance saved successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Attendance summary (protected)
router.get("/summary/:classId", authMiddleware, async (req, res) => {
  try {
    const { classId } = req.params;
    const records = await Attendance.find({ classId }).populate(
      "studentId",
      "name rollNo"
    );

    // Calculate percentages
    const summary = {};

    records.forEach((r) => {
      if (!r.studentId) return; // skip broken or missing student reference

      const sid = r.studentId._id.toString();
      if (!summary[sid]) {
        summary[sid] = {
          name: r.studentId.name,
          rollNo: r.studentId.rollNo,
          total: 0,
          present: 0,
        };
      }
      summary[sid].total += 1;
      if (r.status === "Present") summary[sid].present += 1;
    });

    const result = Object.values(summary).map((s) => ({
      ...s,
      percentage: ((s.present / s.total) * 100).toFixed(2),
    }));

    res.json(result);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

export default router;
