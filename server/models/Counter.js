import mongoose from "mongoose";

const counterSchema = new mongoose.Schema({
  college: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "College",
    required: true,
  },
  model: { type: String, required: true },
  seq: { type: Number, default: 0 },
});

counterSchema.index({ college: 1, model: 1 }, { unique: true });

export default mongoose.model("Counter", counterSchema);
