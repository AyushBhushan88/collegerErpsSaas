import bcrypt from "bcryptjs";
import User from "../models/User.js";

/**
 * @desc    Create Faculty (ADMIN only)
 * @route   POST /api/admin/faculty
 * @access  ADMIN
 */
export const createFaculty = async (req, res) => {
  try {
    const { name, email, password, facultyId, department, designation } =
      req.body;

    // 🔍 Validation
    if (!name || !email || !password || !facultyId) {
      return res.status(400).json({
        message: "Name, email, password and facultyId are required",
      });
    }

    // ❌ Duplicate email check
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({
        message: "User with this email already exists",
      });
    }

    // 🔐 Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // 🧑‍🏫 Create faculty user
    const faculty = await User.create({
      name,
      email,
      password: hashedPassword,
      role: "FACULTY",
      facultyId,
      department,
      designation,
      college: req.user.college, // tenant-safe
    });

    res.status(201).json({
      message: "Faculty created successfully",
      faculty,
    });
  } catch (error) {
    console.error("Create Faculty Error:", error);
    res.status(500).json({ message: "Server Error" });
  }
};
