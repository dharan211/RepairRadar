import { Router } from "express";
import multer from "multer";
import path from "path";
import crypto from "crypto";
import { protect } from "../middleware/auth.js";
import { createDiagnosis, listDiagnoses, getDiagnosis, updateAction } from "../controllers/diagnosisController.js";
const storage = multer.diskStorage({
  destination: "uploads/",
  filename: (req, file, cb) => cb(null, `${crypto.randomUUID()}${path.extname(file.originalname).toLowerCase()}`)
});
const upload = multer({ storage, limits: { fileSize: 5 * 1024 * 1024 }, fileFilter: (req, file, cb) => {
  const ok = ["image/jpeg", "image/png", "image/webp"].includes(file.mimetype);
  cb(ok ? null : new Error("Only JPG, PNG and WEBP images are accepted."), ok);
}});
const router = Router();
router.use(protect);
router.get("/", listDiagnoses);
router.post("/", upload.single("image"), createDiagnosis);
router.get("/:id", getDiagnosis);
router.patch("/:id/action", updateAction);
export default router;
