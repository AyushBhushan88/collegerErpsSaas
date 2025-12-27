import express from "express";
import { protect } from "../middleware/authMiddleware.js";
import { allowRoles } from "../middleware/roleMiddleware.js";
import { tenantGuard } from "../middleware/tenantMiddleware.js";
import { createStudent } from "../controllers/adminStudentController.js";

const router = express.Router();

router.use(protect, allowRoles("SUPER_ADMIN", "ADMIN"), tenantGuard);

router.post("/student", createStudent);

export default router;
