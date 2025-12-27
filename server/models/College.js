import mongoose from 'mongoose'

const collegeSchema = new mongoose.Schema({
  name: String,
  code: { type: String, unique: true }, 
  plan: { type: String, enum: ['FREE', 'PRO', 'ENTERPRISE'], default: 'FREE' },
  storageLimitMB: Number
}, { timestamps: true })

export default mongoose.model('College', collegeSchema)
