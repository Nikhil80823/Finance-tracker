import mongoose from "mongoose";
import {
  LEDGER_TYPES,
  LEDGER_STATUS,
} from "../constants.js";

const ledgerSchema = new mongoose.Schema(
  {
    // ─── Relations ────────────────────────────────────
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: [true, "User is required"],
      index: true,
    },

    // ─── Core Fields ──────────────────────────────────
    personName: {
      type: String,
      required: [true, "Person name is required"],
      trim: true,
      minlength: [2, "Name must be at least 2 characters"],
      maxlength: [50, "Name cannot exceed 50 characters"],
    },

    type: {
      type: String,
      enum: {
        values: Object.values(LEDGER_TYPES),
        message: "Type must be lend or borrow",
      },
      required: [true, "Ledger type is required"],
      index: true,
    },

    totalAmount: {
      type: Number,
      required: [true, "Total amount is required"],
      min: [0.01, "Amount must be greater than 0"],
      set: (val) => Math.round(val * 100) / 100,
    },

    remainingAmount: {
      type: Number,
      min: [0, "Remaining amount cannot be negative"],
      set: (val) => Math.round(val * 100) / 100,
    },

    status: {
      type: String,
      enum: {
        values: Object.values(LEDGER_STATUS),
        message: "Invalid status",
      },
      default: LEDGER_STATUS.PENDING,
      index: true,
    },

    dueDate: {
      type: Date,
      default: null,
      index: true,
    },

    notes: {
      type: String,
      trim: true,
      maxlength: [500, "Notes cannot exceed 500 characters"],
      default: "",
    },

    // ─── Soft Delete ──────────────────────────────────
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

// ─── INDEXES ──────────────────────────────────────────
ledgerSchema.index({ userId: 1, status: 1 });
ledgerSchema.index({ userId: 1, type: 1 });
ledgerSchema.index({ userId: 1, dueDate: 1 });
ledgerSchema.index({ userId: 1, isDeleted: 1 });
ledgerSchema.index({ userId: 1, type: 1, status: 1 });

// ─── PRE HOOKS ────────────────────────────────────────

// Set remainingAmount = totalAmount on create
ledgerSchema.pre("save", function (next) {
  // Only on new documents
  if (this.isNew) {
    this.remainingAmount = this.totalAmount;
  }
  next();
});

// Auto update status based on remainingAmount
ledgerSchema.pre("save", function (next) {
  if (!this.isNew) {
    if (this.remainingAmount === 0) {
      this.status = LEDGER_STATUS.SETTLED;
    } else if (
      this.remainingAmount < this.totalAmount &&
      this.remainingAmount > 0
    ) {
      this.status = LEDGER_STATUS.PARTIAL;
    } else if (
      this.dueDate &&
      this.dueDate < new Date() &&
      this.remainingAmount > 0
    ) {
      this.status = LEDGER_STATUS.OVERDUE;
    }
  }
  next();
});

// Filter deleted entries
ledgerSchema.pre(/^find/, function (next) {
  this.find({ isDeleted: { $ne: true } });
  next();
});

// ─── INSTANCE METHODS ─────────────────────────────────

// Soft delete
ledgerSchema.methods.softDelete = async function () {
  this.isDeleted = true;
  this.deletedAt = Date.now();
  await this.save();
};

// Check if overdue
ledgerSchema.methods.isOverdue = function () {
  return (
    this.dueDate &&
    this.dueDate < new Date() &&
    this.remainingAmount > 0
  );
};

// Apply payment → reduce remainingAmount
ledgerSchema.methods.applyPayment = async function (amount) {
  if (amount > this.remainingAmount) {
    throw new Error("Payment amount exceeds remaining amount");
  }

  this.remainingAmount = Math.round(
    (this.remainingAmount - amount) * 100
  ) / 100;

  // Status auto updates via pre save hook
  await this.save();
  return this;
};

// ─── STATIC METHODS ───────────────────────────────────

// Get summary for a user
ledgerSchema.statics.getSummary = async function (userId) {
  return await this.aggregate([
    {
      $match: {
        userId: new mongoose.Types.ObjectId(userId),
        isDeleted: { $ne: true },
      },
    },
    {
      $group: {
        _id: "$type",
        totalAmount: { $sum: "$totalAmount" },
        remainingAmount: { $sum: "$remainingAmount" },
        count: { $sum: 1 },
      },
    },
  ]);
};

// Get overdue entries
ledgerSchema.statics.getOverdue = function (userId) {
  return this.find({
    userId,
    dueDate: { $lt: new Date() },
    remainingAmount: { $gt: 0 },
    isDeleted: { $ne: true },
  });
};

// ─── VIRTUAL FIELDS ───────────────────────────────────

// How much has been paid
ledgerSchema.virtual("paidAmount").get(function () {
  return Math.round((this.totalAmount - this.remainingAmount) * 100) / 100;
});

// Payment progress percentage
ledgerSchema.virtual("progressPercentage").get(function () {
  if (this.totalAmount === 0) return 0;
  return Math.round(
    ((this.totalAmount - this.remainingAmount) / this.totalAmount) * 100
  );
});

// Is overdue virtual
ledgerSchema.virtual("isDueDatePassed").get(function () {
  return this.dueDate ? this.dueDate < new Date() : false;
});

// ─── TO JSON ──────────────────────────────────────────
ledgerSchema.set("toJSON", {
  virtuals: true,
  transform: function (doc, ret) {
    delete ret.__v;
    delete ret.isDeleted;
    delete ret.deletedAt;
    return ret;
  },
});

export const Ledger = mongoose.model("Ledger", ledgerSchema);