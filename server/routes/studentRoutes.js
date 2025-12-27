import express from "express";
import { protect } from "../middleware/authMiddleware.js";
import { allowRoles } from "../middleware/roleMiddleware.js";
import { tenantGuard } from "../middleware/tenantMiddleware.js";
import {
  getDashboardStats,
  getMyAttendance,
  getMyResults,
  getStudentNotices,
  getMyFees,
} from "../controllers/studentController.js";

const router = express.Router();

router.use(protect, allowRoles("STUDENT"), tenantGuard);

router.get("/dashboard", getDashboardStats);
router.get("/attendance", getMyAttendance);
router.get("/results", getMyResults);
router.get("/notices", getStudentNotices);
router.get("/fees", getMyFees);

export default router;
