import express from "express";
import { protect } from "../middleware/authMiddleware.js";
import { allowRoles } from "../middleware/roleMiddleware.js";
import { tenantGuard } from "../middleware/tenantMiddleware.js";
import {
  getDashboardStats,
  markAttendance,
  uploadMarks,
  getFacultyNotices,
} from "../controllers/facultyController.js";

const router = express.Router();

router.use(protect, allowRoles("FACULTY"), tenantGuard);

router.get("/dashboard", getDashboardStats);
router.post("/attendance", markAttendance);
router.post("/marks", uploadMarks);
router.get("/notices", getFacultyNotices);

export default router;
