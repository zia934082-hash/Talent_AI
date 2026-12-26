import { Router } from "express";
import {
  getJobs, getJobById, createJob, updateJob, deleteJob,
} from "../controllers/job.controller.js";
import { protect } from "../middleware/auth.middleware.js";
import { allowRoles } from "../middleware/role.middleware.js";

const router = Router();

router.get("/", getJobs);
router.get("/:id", getJobById);
router.post("/", protect, allowRoles("recruiter", "admin"), createJob);
router.put("/:id", protect, updateJob);
router.delete("/:id", protect, deleteJob);

export default router;