import express from "express";
import { protect } from "../middleware/authMiddleware.js";
import { allowRoles } from "../middleware/roleMiddleware.js";
import {
  getDashboardStats,
  createNotice,
  getAllNotices,
} from "../controllers/adminController.js";
import { tenantGuard } from "../middleware/tenantMiddleware.js";
import { createStudent } from "../controllers/adminStudentController.js";

const router = express.Router();

// SUPER_ADMIN + ADMIN only
router.use(protect, allowRoles("SUPER_ADMIN", "ADMIN"), tenantGuard);

router.post("/student", createStudent);
router.get("/dashboard", getDashboardStats);
router.post("/notices", createNotice);
router.get("/notices", getAllNotices);

export default router;
