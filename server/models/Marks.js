import mongoose from 'mongoose'

const marksSchema = new mongoose.Schema({
  student: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  subject: { type: mongoose.Schema.Types.ObjectId, ref: 'Subject' },
  exam: { type: mongoose.Schema.Types.ObjectId, ref: 'Exam' },
  marksObtained: Number,
  college: { type: mongoose.Schema.Types.ObjectId, ref: 'College' }
}, { timestamps: true })

export default mongoose.model('Marks', marksSchema)
