import mongoose from 'mongoose'

const subjectSchema = new mongoose.Schema({
  name: String,
  code: String,
  college: { type: mongoose.Schema.Types.ObjectId, ref: 'College' }
})

export default mongoose.model('Subject', subjectSchema)
