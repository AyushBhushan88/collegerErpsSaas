import mongoose from 'mongoose'

const attendanceSchema = new mongoose.Schema({
  student: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  subject: { type: mongoose.Schema.Types.ObjectId, ref: 'Subject' },
  date: Date,
  status: { type: String, enum: ['PRESENT', 'ABSENT'] },
  markedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  college: { type: mongoose.Schema.Types.ObjectId, ref: 'College' }
}, { timestamps: true })

export default mongoose.model('Attendance', attendanceSchema)
