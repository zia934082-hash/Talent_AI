import { Router } from "express";
import {
  applyToJob, getMyApplications, getAllApplications, updateApplicationStatus,
} from "../controllers/application.controller.js";
import { protect } from "../middleware/auth.middleware.js";
import { allowRoles } from "../middleware/role.middleware.js";

const router = Router();

router.post("/", protect, allowRoles("candidate"), applyToJob);
router.get("/my", protect, allowRoles("candidate"), getMyApplications);
router.get("/", protect, allowRoles("recruiter", "admin"), getAllApplications);
router.patch("/:id/status", protect, allowRoles("recruiter", "admin"), updateApplicationStatus);

export default router;