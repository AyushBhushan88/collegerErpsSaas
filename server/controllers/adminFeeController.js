import User from "../models/User.js";
import Fee from "../models/Fee.js";

export const addFeeRecord = async (req, res) => {
  try {
    // Find student by studentId string
    const student = await User.findOne({ studentId: req.body.studentId });
    if (!student) return res.status(404).json({ message: "Student not found" });

    // Create Fee record with ObjectId
    const fee = await Fee.create({
      student: student._id, // <-- ObjectId here
      college: req.user.college,
      receiptNo: req.body.receiptNo,
      semester: req.body.semester,
      amount: req.body.amount,
      paymentMode: req.body.paymentMode,
      paymentDate: req.body.paymentDate,
    });

    res.status(201).json(fee);
  } catch (error) {
    console.error("Add Fee Error:", error);
    res.status(500).json({ message: "Server Error" });
  }
};
