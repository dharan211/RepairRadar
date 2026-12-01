import { Router } from "express";
import { listServices, nearbyServices, createService } from "../controllers/serviceController.js";
import { protect, adminOnly } from "../middleware/auth.js";
const router = Router();
router.get("/", listServices);
router.get("/nearby", nearbyServices);
router.post("/", protect, adminOnly, createService);
export default router;
