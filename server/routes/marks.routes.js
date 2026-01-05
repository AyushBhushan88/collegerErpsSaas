import express from "express";
import { protect } from "../middleware/authMiddleware.js";
import { allowRoles } from "../middleware/roleMiddleware.js";
import { tenantGuard } from "../middleware/tenantMiddleware.js";
import {
  addMarks,
  getMyMarks,
  getAllMarks,
} from "../controllers/marksController.js";

const router = express.Router();

// Faculty / Admin add marks
router.post(
  "/",
  protect,
  allowRoles("FACULTY", "ADMIN"),
  tenantGuard,
  addMarks
);

// Student view own marks
router.get("/my", protect, allowRoles("STUDENT"), tenantGuard, getMyMarks);

// Admin view all
router.get(
  "/all",
  protect,
  allowRoles("ADMIN", "SUPER_ADMIN"),
  tenantGuard,
  getAllMarks
);

export default router;
