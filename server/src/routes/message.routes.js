import { Router } from "express";
import { getMyMessages, sendMessage } from "../controllers/message.controller.js";
import { protect } from "../middleware/auth.middleware.js";

const router = Router();

router.get("/", protect, getMyMessages);
router.post("/", protect, sendMessage);

export default router;