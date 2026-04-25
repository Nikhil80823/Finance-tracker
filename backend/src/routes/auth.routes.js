import { Router } from "express";
import {
  getCurrentUser,
  syncUser,
  updateProfile,
  deleteAccount,
} from "../controllers/auth.controller.js";
import { verifyFirebaseToken } from "../middlewares/aut.middleware.js";

const router = Router();

// All routes need Firebase token verification
router.use(verifyFirebaseToken);

// ─── Routes ────────────────────────────────────────
router.post("/sync", syncUser);           // After login
router.get("/me", getCurrentUser);         // Get profile
router.patch("/profile", updateProfile);   // Update profile
router.delete("/account", deleteAccount);  // Delete account

export default router;