import mongoose from "mongoose";
import jwt from "jsonwebtoken";
import { CURRENCIES, USER_ROLES } from "../constants.js";

const userSchema = new mongoose.Schema(
  {
    // ─── Firebase ──────────────────────────────────
    firebaseUid: {
      type: String,
      required: [true, "Firebase UID is required"],
      unique: true,
      index: true,
      // This is the unique ID Firebase gives every user
    },

    // ─── Basic Info ────────────────────────────────
    name: {
      type: String,
      required: [true, "Name is required"],
      trim: true,
      minlength: [2, "Name must be at least 2 characters"],
      maxlength: [50, "Name cannot exceed 50 characters"],
    },

    email: {
      type: String,
      required: [true, "Email is required"],
      unique: true,
      lowercase: true,
      trim: true,
      index: true,
    },

    // ─── Profile ───────────────────────────────────
    avatar: {
      type: String,
      default: "",
    },

    role: {
      type: String,
      enum: {
        values: Object.values(USER_ROLES),
        message: "Invalid role",
      },
      default: USER_ROLES.USER,
    },

    currency: {
      type: String,
      enum: {
        values: Object.values(CURRENCIES),
        message: "Invalid currency",
      },
      default: CURRENCIES.INR,
    },

    // ─── Auth Provider ─────────────────────────────
    provider: {
      type: String,
      enum: ["email", "google", "github"],
      default: "email",
      // Track how user signed up
    },

    // ─── Account Status ────────────────────────────
    isActive: {
      type: Boolean,
      default: true,
    },

    isEmailVerified: {
      type: Boolean,
      default: false,
    },

    // ─── Our JWT Refresh Token ─────────────────────
    refreshToken: {
      type: String,
      select: false,
    },

    // ─── Soft Delete ───────────────────────────────
    isDeleted: {
      type: Boolean,
      default: false,
      index: true,
    },

    deletedAt: {
      type: Date,
      default: null,
    },
  },
  {
    timestamps: true,
  }
);

// ─── INDEXES ───────────────────────────────────────
userSchema.index({ email: 1, isActive: 1 });

// ─── PRE HOOKS ─────────────────────────────────────

// Filter deleted users
userSchema.pre(/^find/, function (next) {
  this.find({ isDeleted: { $ne: true } });
  next();
});

// ─── INSTANCE METHODS ──────────────────────────────

// Generate our own JWT (extra security layer)
userSchema.methods.generateAccessToken = function () {
  return jwt.sign(
    {
      _id: this._id,
      firebaseUid: this.firebaseUid,
      email: this.email,
      name: this.name,
      role: this.role,
    },
    process.env.JWT_SECRET,
    {
      expiresIn: process.env.JWT_EXPIRES_IN || "1d",
    }
  );
};

// Soft delete
userSchema.methods.softDelete = async function () {
  this.isDeleted = true;
  this.isActive = false;
  this.deletedAt = Date.now();
  await this.save();
};

// ─── STATIC METHODS ────────────────────────────────

// Find by Firebase UID
userSchema.statics.findByFirebaseUid = function (firebaseUid) {
  return this.findOne({ firebaseUid, isActive: true });
};

// Find or create user (used after Firebase login)
userSchema.statics.findOrCreate = async function (firebaseUser) {
  // Check if user exists
  let user = await this.findOne({
    firebaseUid: firebaseUser.uid,
  });

  // If not exists → create new user
  if (!user) {
    user = await this.create({
      firebaseUid: firebaseUser.uid,
      name: firebaseUser.name || "User",
      email: firebaseUser.email,
      avatar: firebaseUser.picture || "",
      provider: firebaseUser.firebase?.sign_in_provider
        ?.replace(".com", "")
        ?.replace("google", "google")
        || "email",
      isEmailVerified: firebaseUser.email_verified || false,
    });
  }

  return user;
};

// ─── VIRTUAL FIELDS ────────────────────────────────
userSchema.virtual("profileUrl").get(function () {
  return this.avatar ||
    `https://ui-avatars.com/api/?name=${this.name}&background=random`;
});

// ─── TO JSON ───────────────────────────────────────
userSchema.set("toJSON", {
  virtuals: true,
  transform: function (doc, ret) {
    delete ret.refreshToken;
    delete ret.__v;
    delete ret.isDeleted;
    delete ret.deletedAt;
    return ret;
  },
});

export const User = mongoose.model("User", userSchema);