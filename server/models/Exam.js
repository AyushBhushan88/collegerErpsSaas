import mongoose from 'mongoose'

const examSchema = new mongoose.Schema({
  name: String,
  maxMarks: Number,
  weightage: Number,
  college: { type: mongoose.Schema.Types.ObjectId, ref: 'College' }
})

export default mongoose.model('Exam', examSchema)
