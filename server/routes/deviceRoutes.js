import { Router } from "express";
import { listDevices, createDevice, deleteDevice } from "../controllers/deviceController.js";
import { protect } from "../middleware/auth.js";
const router = Router();
router.use(protect);
router.get("/", listDevices);
router.post("/", createDevice);
router.delete("/:id", deleteDevice);
export default router;
