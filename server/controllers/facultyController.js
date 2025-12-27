import Attendance from '../models/Attendance.js'
import Marks from '../models/Marks.js'
import Notice from '../models/Notice.js'

export const getDashboardStats = (req, res) => {
  res.json({ classes: 5, pendingUploads: 3 })
}

export const markAttendance = async (req, res) => {
  const { records } = req.body
  // records expects array of objects
  const saved = await Attendance.insertMany(
    records.map(r => ({ ...r, markedBy: req.user.id, college: req.user.college }))
  )
  res.json({ message: 'Attendance marked', count: saved.length })
}

export const uploadMarks = async (req, res) => {
  const records = req.body.records.map(r => ({ ...r, college: req.user.college }))
  const saved = await Marks.insertMany(records)
  res.json({ message: 'Marks uploaded', count: saved.length })
}

export const getFacultyNotices = async (req, res) => {
  const notices = await Notice.find({ 
    targetRoles: 'FACULTY', 
    college: req.user.college 
  }).sort({ createdAt: -1 })
  res.json(notices)
}
