import Notice from '../models/Notice.js'

export const getDashboardStats = (req, res) => {
  res.json({
    users: 1200,
    students: 980,
    faculty: 45
  })
}

export const createNotice = async (req, res) => {
  const notice = await Notice.create({
    ...req.body,
    createdBy: req.user.id,
    college: req.user.college
  })
  res.json(notice)
}

export const getAllNotices = async (req, res) => {
  const notices = await Notice.find({ college: req.user.college }).sort({ createdAt: -1 })
  res.json(notices)
}
