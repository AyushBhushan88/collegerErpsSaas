import User from "../models/User.js";
import Fee from "../models/Fee.js";
import Counter from "../models/Counter.js";
import { ToWords } from "to-words";

const toWords = new ToWords({ currency: true });

export const addFeeRecord = async (req, res) => {
  try {
    const { studentId, semester, amount, paymentMode, paymentDate } = req.body;

    // 1. Get/Update Sequential Receipt No for this College
    const counter = await Counter.findOneAndUpdate(
      { college: req.user.college, model: "feeReceipt" },
      { $inc: { seq: 1 } },
      { new: true, upsert: true }
    );

    const currentYear = new Date().getFullYear();
    const receiptNo = `RCPT/${currentYear}/${counter.seq
      .toString()
      .padStart(4, "0")}`;

    // 2. Find student (must belong to same college)
    const student = await User.findOne({
      studentId,
      college: req.user.college,
    });
    if (!student) return res.status(404).json({ message: "Student not found" });

    // 3. Create Fee record with GST-ready data
    const fee = await Fee.create({
      student: student._id,
      college: req.user.college,
      receiptNo,
      semester,
      amount,
      amountInWords: toWords.convert(amount),
      paymentMode,
      paymentDate: paymentDate || Date.now(),
    });

    res.status(201).json({ success: true, fee });
  } catch (error) {
    console.error("Add Fee Error:", error);
    res.status(500).json({ message: "Server Error" });
  }
};
