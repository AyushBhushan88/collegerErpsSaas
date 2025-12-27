import User from "../models/User.js";
import bcrypt from "bcryptjs";

/**
 * @desc   Create Student (ADMIN / SUPER_ADMIN)
 * @route  POST /api/admin/student
 */
export const createStudent = async (req, res) => {
  try {
    const { name, email, password, rollNo, branch, year, studentId } = req.body;

    if (!name || !email || !password || !rollNo) {
      return res.status(400).json({ message: "Missing required fields" });
    }

    // Check if email already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(409).json({ message: "User already exists" });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create STUDENT user
    const student = await User.create({
      name,
      email,
      password: hashedPassword,
      role: "STUDENT",
      college: req.user.college, // tenant isolation
      rollNo,
      branch,
      year,
      studentId,
    });

    res.status(201).json({
      message: "Student created successfully",
      student,
    });
  } catch (error) {
    console.error("Create Student Error:", error);
    res.status(500).json({ message: "Server error" });
  }
};
