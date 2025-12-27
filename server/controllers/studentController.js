import Attendance from "../models/Attendance.js";
import Marks from "../models/Marks.js";
import Notice from "../models/Notice.js";
import { calculateGPA } from "../utils/gpaCalculator.js";
import Fee from "../models/Fee.js";

export const getDashboardStats = (req, res) => {
  res.json({ attendance: "92%", notices: 4 });
};

export const getMyAttendance = async (req, res) => {
  const data = await Attendance.find({ student: req.user.id }).populate(
    "subject",
    "name code"
  );
  res.json(data);
};

export const getMyResults = async (req, res) => {
  const marks = await Marks.find({ student: req.user.id })
    .populate("subject", "name")
    .populate("exam", "name maxMarks weightage");

  const gpa = calculateGPA(marks);
  res.json({ marks, gpa });
};

export const getStudentNotices = async (req, res) => {
  const notices = await Notice.find({
    targetRoles: "STUDENT",
    college: req.user.college,
  }).sort({ createdAt: -1 });
  res.json(notices);
};

export const getMyFees = async (req, res) => {
  const fees = await Fee.find({
    student: req.user._id,
    college: req.user.college,
  }).sort({ createdAt: -1 });

  res.json(fees);
};
