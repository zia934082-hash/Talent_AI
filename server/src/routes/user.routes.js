import { Router } from "express";
import {
  getUsers, getUserStats, getRecruiterStats, getCompanyManagers, getUserById,
  createUser, registerRecruiter, updateUser, updateUserStatus, deleteUser, getContacts,
} from "../controllers/user.controller.js";
import { protect } from "../middleware/auth.middleware.js";
import { allowRoles } from "../middleware/role.middleware.js";

const router = Router();

router.get("/", protect, allowRoles("admin", "recruiter"), getUsers);
router.get("/stats", protect, allowRoles("admin"), getUserStats);
router.get("/recruiter-stats", protect, allowRoles("admin"), getRecruiterStats);
router.get("/company-managers", protect, allowRoles("recruiter"), getCompanyManagers);
router.get("/contacts", protect, getContacts);
router.get("/:id", protect, getUserById);
router.post("/recruiter-registration", registerRecruiter);
router.post("/", protect, allowRoles("admin"), createUser);
router.put("/:id", protect, updateUser);
router.patch("/:id/status", protect, allowRoles("admin"), updateUserStatus);
router.delete("/:id", protect, allowRoles("admin"), deleteUser);

export default router;