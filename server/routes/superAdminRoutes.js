import express from 'express'
import { createCollege } from '../controllers/superAdminController.js'

const router = express.Router()
// In production, add a SuperAdmin protect middleware here
router.post('/college', createCollege)

export default router
