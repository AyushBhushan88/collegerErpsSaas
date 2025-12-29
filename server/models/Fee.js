import mongoose from "mongoose";

const feeSchema = new mongoose.Schema(
  {
    student: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    college: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "College",
      required: true,
    },
    receiptNo: { type: String, required: true },
    semester: String,
    amount: { type: Number, required: true },
    amountInWords: String,
    paymentMode: { type: String, enum: ["CASH", "UPI", "CARD", "NETBANKING"] },
    status: { type: String, enum: ["PAID", "PENDING"], default: "PAID" },
    paymentDate: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

feeSchema.index({ college: 1, receiptNo: 1 }, { unique: true });

export default mongoose.model("Fee", feeSchema);
