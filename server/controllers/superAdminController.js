import College from '../models/College.js'
import User from '../models/User.js'
import bcrypt from 'bcryptjs'

export const createCollege = async (req, res) => {
  const college = await College.create(req.body)

  const admin = await User.create({
    name: 'College Admin',
    email: req.body.adminEmail,
    password: await bcrypt.hash(req.body.adminPassword, 10),
    role: 'ADMIN',
    college: college._id
  })

  res.json({ college, admin })
}
