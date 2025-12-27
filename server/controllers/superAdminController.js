import College from "../models/College.js";
import bcrypt from "bcryptjs";
import User from "../models/User.js";

export const createCollege = async (req, res) => {
  try {
    const { name, code, plan } = req.body;

    const collegeExists = await College.findOne({ code });
    if (collegeExists) {
      return res.status(400).json({ message: "College already exists" });
    }

    const college = await College.create({
      name,
      code,
      plan,
    });

    res.status(201).json(college);
  } catch (error) {
    console.error("Create College Error:", error);
    res.status(500).json({ message: "Server Error" });
  }
};

/* ---------- CREATE COLLEGE ADMIN ---------- */
export const createAdmin = async (req, res) => {
  try {
    const { name, email, password, college } = req.body;

    if (!name || !email || !password || !college) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const adminExists = await User.findOne({ email });
    if (adminExists) {
      return res.status(400).json({ message: "Admin already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const admin = await User.create({
      name,
      email,
      password: hashedPassword,
      role: "ADMIN",
      college, // must be COLLEGE _id
    });

    res.status(201).json({
      message: "Admin created successfully",
      admin,
    });
  } catch (error) {
    console.error("Create Admin Error:", error);
    res.status(500).json({ message: "Server Error" });
  }
};
