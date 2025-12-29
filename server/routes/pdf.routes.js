import express from "express";
import { protect } from "../middleware/authMiddleware.js";
import { allowRoles } from "../middleware/roleMiddleware.js";
import { tenantGuard } from "../middleware/tenantMiddleware.js";

import {
  generateStudentIdCard,
  generateFacultyIdCard,
  generateFeeReceipt,
} from "../controllers/pdf.controller.js";
import { addFeeRecord } from "../controllers/adminFeeController.js";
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

// routes/fee.routes.js
router.post(
  "/add-record",
  protect,
  allowRoles("ADMIN", "SUPER_ADMIN"),
  tenantGuard,
  addFeeRecord
);

router.get(
  "/receipt/:receiptNo(*)",
  protect,
  // allowRoles("STUDENT", "ADMIN", "SUPER_ADMIN"),
  // tenantGuard,
  generateFeeReceipt
);

export default router;
