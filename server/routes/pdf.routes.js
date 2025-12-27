import express from "express";
import { protect } from "../middleware/authMiddleware.js";
import { allowRoles } from "../middleware/roleMiddleware.js";
import { tenantGuard } from "../middleware/tenantMiddleware.js";

import {
  generateStudentIdCard,
  generateFacultyIdCard,
  generateFeeReceipt,
} from "../controllers/pdf.controller.js";

const router = express.Router();

/* ---------- 🎓 STUDENT ID CARD ---------- */
router.get(
  "/student-id/:userId",
  protect,
  allowRoles("STUDENT", "ADMIN", "SUPER_ADMIN"),
  tenantGuard,
  generateStudentIdCard
);

/* ---------- 🧑‍🏫 FACULTY ID CARD ---------- */
router.get(
  "/faculty-id/:userId",
  protect,
  allowRoles("FACULTY", "ADMIN", "SUPER_ADMIN"),
  tenantGuard,
  generateFacultyIdCard
);

router.get(
  "/fee-receipt/:receiptNo",
  protect,
  allowRoles("STUDENT", "ADMIN", "SUPER_ADMIN"),
  tenantGuard,
  generateFeeReceipt
);

export default router;
