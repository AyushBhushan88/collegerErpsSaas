import express from "express";
import { protect } from "../middleware/authMiddleware.js";
import { allowRoles } from "../middleware/roleMiddleware.js";
import { tenantGuard } from "../middleware/tenantMiddleware.js";
import { generateFeeReceipt } from "../controllers/pdf.controller.js";

const router = express.Router();

router.get(
  "/fee-receipt/:studentId",
  protect,
  allowRoles("STUDENT", "ADMIN", "SUPER_ADMIN"),
  tenantGuard,
  generateFeeReceipt
);

export default router;
