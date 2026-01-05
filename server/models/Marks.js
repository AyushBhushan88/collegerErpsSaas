import mongoose from "mongoose";

const marksSchema = new mongoose.Schema(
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
    },

    subject: {
      type: String,
      required: true,
    },

    examType: {
      type: String,
      enum: ["INTERNAL", "MIDTERM", "ENDTERM"],
      required: true,
    },

    marksObtained: {
      type: Number,
      required: true,
    },

    maxMarks: {
      type: Number,
      required: true,
    },
  },
  { timestamps: true }
);

// Prevent duplicate marks
marksSchema.index({ student: 1, subject: 1, examType: 1 }, { unique: true });

export default mongoose.model("Marks", marksSchema);
