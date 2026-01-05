import Attendance from "../models/Attendance.js";
import User from "../models/User.js";
import mongoose from "mongoose";

export const markAttendance = async (req, res) => {
  try {
    const { records, subject, date } = req.body;

    if (!records || records.length === 0) {
      return res.status(400).json({ message: "No attendance data" });
    }

    // 1. Normalize Date (Midnight)
    const attendanceDate = new Date(date);
    attendanceDate.setHours(0, 0, 0, 0);

    // 2. Prepare Bulk Operations (Upsert: Update if exists, Insert if new)
    const operations = records.map((r) => ({
      updateOne: {
        filter: {
          student: r.studentId, // Mongoose auto-casts string to ObjectId here
          subject: subject,
          date: attendanceDate,
          college: req.user.college,
        },
        update: {
          $set: {
            status: r.status.toUpperCase(), // Ensure uppercase
            faculty: req.user._id, // Update faculty who marked it
          },
        },
        upsert: true, // <--- THE MAGIC KEY: Create if not exists
      },
    }));

    // 3. Execute
    const result = await Attendance.bulkWrite(operations);

    res.json({
      message: "Attendance processed successfully",
      matched: result.matchedCount, // Records that already existed
      modified: result.modifiedCount, // Records that were updated
      upserted: result.upsertedCount, // New records created
    });
  } catch (err) {
    console.error("Attendance error:", err);
    res
      .status(500)
      .json({ message: "Error processing attendance", error: err.message });
  }
};

export const getMyAttendance = async (req, res) => {
  try {
    // 🔥 FIX: Use .id instead of ._id based on your log output
    const studentId = req.user.id;
    const collegeId = req.user.college;

    const attendance = await Attendance.find({
      student: studentId,
      college: collegeId,
    })
      .populate("subject", "name") // Optional: Keep if you need subject details
      .sort({ date: -1 });

    res.json(attendance);
  } catch (err) {
    console.error("Fetch Error:", err);
    res.status(500).json({ message: "Error fetching attendance" });
  }
};

export const getAllAttendance = async (req, res) => {
  const attendance = await Attendance.find({
    college: req.user.college,
  })
    .populate("student", "name email")
    .populate("faculty", "name email")
    .sort({ date: -1 });

  res.json(attendance);
};
