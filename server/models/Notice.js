import mongoose from 'mongoose'

const noticeSchema = new mongoose.Schema({
  title: String,
  message: String,
  targetRoles: [{ type: String, enum: ['ADMIN', 'FACULTY', 'STUDENT'] }],
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  college: { type: mongoose.Schema.Types.ObjectId, ref: 'College' }
}, { timestamps: true })

export default mongoose.model('Notice', noticeSchema)
