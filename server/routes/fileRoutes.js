import express from "express";
import { protect } from "../middleware/authMiddleware.js";
import { upload } from "../middleware/multerMiddleware.js";
import { tenantGuard } from "../middleware/tenantMiddleware.js";
import { uploadFile, getMyFiles } from "../controllers/fileController.js";

const router = express.Router();

router.post("/", protect, tenantGuard, upload.single("file"), uploadFile);
router.get("/", protect, tenantGuard, getMyFiles);

export default router;
