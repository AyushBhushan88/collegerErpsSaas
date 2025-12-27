import File from '../models/File.js'

export const uploadFile = async (req, res) => {
  if (!req.file) return res.status(400).json({message: 'No file uploaded'})
  
  const file = await File.create({
    originalName: req.file.originalname,
    fileName: req.file.filename,
    mimeType: req.file.mimetype,
    size: req.file.size,
    uploadedBy: req.user.id,
    category: req.body.category,
    college: req.user.college
  })
  res.json(file)
}

export const getMyFiles = async (req, res) => {
  const files = await File.find({ uploadedBy: req.user.id })
  res.json(files)
}
