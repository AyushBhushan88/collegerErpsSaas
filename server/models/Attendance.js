import mongoose from "mongoose";

const attendanceSchema = new mongoose.Schema(
  {
    college: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "College",
      required: true,
    },

    student: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    faculty: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    subject: {
      type: String,
      required: true,
    },

    date: {
      type: Date,
      required: true,
    },

    status: {
      type: String,
      enum: ["PRESENT", "ABSENT"],
      required: true,
    },
  },
  { timestamps: true }
);

// Prevent duplicate attendance for same student, subject & date
attendanceSchema.index({ student: 1, subject: 1, date: 1 }, { unique: true });

export default mongoose.model("Attendance", attendanceSchema);
