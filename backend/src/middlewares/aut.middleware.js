import { firebaseAdmin } from "../config/firebase.config.js";
import { User } from "../models/User.model.js";
import { ApiError } from "../utils/ApiError.js";
import { asyncHandler } from "../utils/asyncHandler.js";

export const verifyFirebaseToken = asyncHandler(async (req, res, next) => {
  // ─── Step 1: Get token from header ───────────────
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    throw new ApiError(401, "Unauthorized: No token provided");
  }

  const firebaseToken = authHeader.split(" ")[1];

  if (!firebaseToken) {
    throw new ApiError(401, "Unauthorized: Token missing");
  }

  // ─── Step 2: Verify Firebase token ───────────────
  let decodedToken;
  try {
    decodedToken = await firebaseAdmin
      .auth()
      .verifyIdToken(firebaseToken);
  } catch (error) {
    // Handle specific Firebase errors
    if (error.code === "auth/id-token-expired") {
      throw new ApiError(401, "Token expired. Please login again");
    }
    if (error.code === "auth/invalid-id-token") {
      throw new ApiError(401, "Invalid token");
    }
    throw new ApiError(401, "Authentication failed");
  }

  // ─── Step 3: Find or create user in MongoDB ───────
  const user = await User.findOrCreate(decodedToken);

  if (!user) {
    throw new ApiError(401, "User not found");
  }

  if (!user.isActive) {
    throw new ApiError(403, "Account is deactivated");
  }

  // ─── Step 4: Attach user to request ──────────────
  req.user = user;
  next();
});