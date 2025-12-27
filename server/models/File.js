import mongoose from 'mongoose'

const fileSchema = new mongoose.Schema({
  originalName: String,
  fileName: String,
  mimeType: String,
  size: Number,
  uploadedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  visibility: { type: String, enum: ['PRIVATE', 'CLASS', 'PUBLIC'], default: 'PRIVATE' },
  category: { type: String, enum: ['PROFILE', 'ASSIGNMENT', 'NOTICE', 'RESULT'] },
  college: { type: mongoose.Schema.Types.ObjectId, ref: 'College' }
}, { timestamps: true })

export default mongoose.model('File', fileSchema)
