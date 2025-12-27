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
import { createFaculty } from "../controllers/adminFacultyController.js";

import { addFeeRecord } from "../controllers/adminFeeController.js";

const router = express.Router();

// SUPER_ADMIN + ADMIN only
router.use(protect, allowRoles("SUPER_ADMIN", "ADMIN"), tenantGuard);
router.post("/faculty", createFaculty);
router.post("/student", createStudent);
router.get("/dashboard", getDashboardStats);
router.post("/notices", createNotice);
router.get("/notices", getAllNotices);
router.post("/student/:studentId/fee", addFeeRecord);

export default router;
