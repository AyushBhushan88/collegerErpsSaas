import express from "express";
import { protect } from "../middleware/authMiddleware.js";
import { allowRoles } from "../middleware/roleMiddleware.js";
import { tenantGuard } from "../middleware/tenantMiddleware.js";
import {
  markAttendance,
  getMyAttendance,
  getAllAttendance,
} from "../controllers/attendanceController.js";

const router = express.Router();

// Faculty marks attendance
router.post(
  "/mark",
  protect,
  allowRoles("FACULTY"),
  tenantGuard,
  markAttendance
);

// Student views own attendance
router.get("/my", protect, allowRoles("STUDENT"), tenantGuard, getMyAttendance);

// Admin views all
router.get(
  "/all",
  protect,
  allowRoles("ADMIN", "SUPER_ADMIN"),
  tenantGuard,
  getAllAttendance
);

export default router;
