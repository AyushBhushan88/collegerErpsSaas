import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    name: String,
    email: { type: String, unique: true },
    password: String,
    role: {
      type: String,
      enum: ["SUPER_ADMIN", "ADMIN", "STUDENT", "FACULTY"],
    },
    college: { type: mongoose.Schema.Types.ObjectId, ref: "College" },
    rollNo: String,
    branch: String,
    year: Number,
  },

  { timestamps: true }
);

export default mongoose.model("User", userSchema);
