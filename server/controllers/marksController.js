import Marks from "../models/Marks.js";
import mongoose from "mongoose";

const getGradePoint = (percentage) => {
  if (percentage >= 90) return 10;
  if (percentage >= 80) return 9;
  if (percentage >= 70) return 8;
  if (percentage >= 60) return 7;
  return 0;
};

// Faculty / Admin → Add Marks
export const addMarks = async (req, res) => {
  try {
    const { studentId, subject, examType, marksObtained, maxMarks } = req.body;

    const marks = await Marks.create({
      college: req.user.college,
      student: new mongoose.Types.ObjectId(studentId),
      faculty: req.user._id,
      subject,
      examType,
      marksObtained,
      maxMarks,
    });

    res.status(201).json({ message: "Marks added", marks });
  } catch (error) {
    console.error(error);
    res.status(400).json({ message: "Marks already exist or invalid data" });
  }
};

// Student → View Own Marks + GPA
export const getMyMarks = async (req, res) => {
  const records = await Marks.find({
    student: req.user.id,
    college: req.user.college,
  });

  let totalPoints = 0;
  let subjects = 0;

  const result = records.map((r) => {
    const percentage = (r.marksObtained / r.maxMarks) * 100;
    const gradePoint = getGradePoint(percentage);

    totalPoints += gradePoint;
    subjects++;

    return {
      subject: r.subject,
      examType: r.examType,
      marks: `${r.marksObtained}/${r.maxMarks}`,
      percentage,
      gradePoint,
    };
  });

  const gpa = subjects > 0 ? (totalPoints / subjects).toFixed(2) : 0;

  res.json({
    marks: result,
    GPA: gpa,
  });
};

// Admin → View All Marks
export const getAllMarks = async (req, res) => {
  const marks = await Marks.find({
    college: req.user.college,
  })
    .populate("student", "name email")
    .populate("faculty", "name email");

  res.json(marks);
};
