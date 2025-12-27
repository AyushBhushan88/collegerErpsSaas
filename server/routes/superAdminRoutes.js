import express from "express";

import { protect } from "../middleware/authMiddleware.js";
import { allowRoles } from "../middleware/roleMiddleware.js";
import {
  createCollege,
  createAdmin,
} from "../controllers/superAdminController.js";

const router = express.Router();

router.use(protect, allowRoles("SUPER_ADMIN"));

router.post("/college", createCollege);
router.post("/admin", createAdmin); // ✅ NEW

// In production, add a SuperAdmin protect middleware here

export default router;
