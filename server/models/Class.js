import mongoose from 'mongoose'

const classSchema = new mongoose.Schema({
  name: String,
  semester: Number,
  department: String,
  subjects: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Subject' }],
  faculty: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  college: { type: mongoose.Schema.Types.ObjectId, ref: 'College' }
})

export default mongoose.model('Class', classSchema)
