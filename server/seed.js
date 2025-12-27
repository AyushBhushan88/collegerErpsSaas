// server/seed.js
import mongoose from "mongoose";
import dotenv from "dotenv";
import bcrypt from "bcryptjs";
import User from "./models/User.js";
import College from "./models/College.js";

dotenv.config();

const seed = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB connected");

    // Remove existing data
    await User.deleteMany();
    await College.deleteMany();

    // Create a College
    const college = await College.create({
      name: "Demo College",
      code: "DEMOCOL",
      plan: "FREE",
    });

    // Create Super Admin
    const superAdmin = await User.create({
      name: "Super Admin",
      email: "superadmin@demo.com",
      password: await bcrypt.hash("password123", 10),
      role: "SUPER_ADMIN",
      college: college._id,
    });

    console.log("Seeded successfully:", { college, superAdmin });
    process.exit();
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

seed();
