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

    college: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "College",
    },

    // 🎓 STUDENT fields
    studentId: {
      type: String,
      unique: true,
      sparse: true,
    },
    rollNo: String,
    branch: String,
    year: Number,

    // 🧑‍🏫 FACULTY fields
    facultyId: {
      type: String,
      unique: true,
      sparse: true,
    },
    department: String,
    designation: String,
  },
  { timestamps: true }
);

// ✅ Pre-save hook to auto-generate studentId
userSchema.pre("save", function (next) {
  if (this.role === "STUDENT" && !this.studentId) {
    this.studentId = "STU" + this._id.toString().slice(-6).toUpperCase();
  }
  next();
});

export default mongoose.model("User", userSchema);
