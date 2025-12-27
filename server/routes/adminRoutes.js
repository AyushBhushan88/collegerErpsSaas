import express from 'express'
import { protect } from '../middleware/authMiddleware.js'
import { allowRoles } from '../middleware/roleMiddleware.js'
import { getDashboardStats, createNotice, getAllNotices } from '../controllers/adminController.js'
import { tenantGuard } from '../middleware/tenantMiddleware.js'

const router = express.Router()

// Apply tenant guard to all admin routes
router.use(protect, allowRoles('ADMIN'), tenantGuard)

router.get('/dashboard', getDashboardStats)
router.post('/notices', createNotice)
router.get('/notices', getAllNotices)

export default router
