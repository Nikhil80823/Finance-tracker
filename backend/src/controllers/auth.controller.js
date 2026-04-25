import { User } from "../models/User.model.js";
import { ApiError } from "../utils/ApiError.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { firebaseAdmin } from "../config/firebase.config.js";

// ─── Get Current User ──────────────────────────────
const getCurrentUser = asyncHandler(async (req, res) => {
  // req.user is set by verifyFirebaseToken middleware
  return res.status(200).json(
    new ApiResponse(200, req.user, "User fetched successfully")
  );
});

// ─── Sync Firebase User with MongoDB ──────────────
// Called after any Firebase login (email, google)
const syncUser = asyncHandler(async (req, res) => {
  // User is already found/created in middleware
  const user = req.user;

  // Generate our own JWT
  const accessToken = user.generateAccessToken();

  return res.status(200).json(
    new ApiResponse(
      200,
      { user, accessToken },
      "User synced successfully"
    )
  );
});

// ─── Update Profile ────────────────────────────────
const updateProfile = asyncHandler(async (req, res) => {
  const { name, currency } = req.body;

  // Only allow updating these fields
  const allowedUpdates = {};
  if (name) allowedUpdates.name = name;
  if (currency) allowedUpdates.currency = currency;

  const user = await User.findByIdAndUpdate(
    req.user._id,
    { $set: allowedUpdates },
    { new: true, runValidators: true }
  );

  return res.status(200).json(
    new ApiResponse(200, user, "Profile updated successfully")
  );
});

// ─── Delete Account ────────────────────────────────
const deleteAccount = asyncHandler(async (req, res) => {
  const user = req.user;

  // Soft delete in MongoDB
  await user.softDelete();

  // Delete from Firebase
  await firebaseAdmin.auth().deleteUser(user.firebaseUid);

  return res.status(200).json(
    new ApiResponse(200, null, "Account deleted successfully")
  );
});

export {
  getCurrentUser,
  syncUser,
  updateProfile,
  deleteAccount,
};