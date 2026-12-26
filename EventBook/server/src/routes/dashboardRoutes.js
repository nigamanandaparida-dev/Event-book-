import { Router } from "express";
import { protect, organizerOnly } from "../middleware/auth.js";
import { stats } from "../controllers/dashboardController.js";
const router = Router();
router.get("/stats", protect, organizerOnly, stats);
export default router;
