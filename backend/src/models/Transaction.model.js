import mongoose from "mongoose";
import {
  TRANSACTION_TYPES,
  TRANSACTION_CATEGORIES,
} from "../constants.js";

const transactionSchema = new mongoose.Schema(
  {
    // ─── Relations ────────────────────────────────────
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: [true, "User is required"],
      index: true,
    },

    // ─── Core Fields ──────────────────────────────────
    amount: {
      type: Number,
      required: [true, "Amount is required"],
      min: [0.01, "Amount must be greater than 0"],
      set: (val) => Math.round(val * 100) / 100, // round to 2 decimals
    },

    type: {
      type: String,
      enum: {
        values: Object.values(TRANSACTION_TYPES),
        message: "Type must be income or expense",
      },
      required: [true, "Transaction type is required"],
      index: true,
    },

    category: {
      type: String,
      required: [true, "Category is required"],
      trim: true,
      lowercase: true,
      enum: {
        values: Object.values(TRANSACTION_CATEGORIES),
        message: "Invalid category",
      },
      index: true,
    },

    date: {
      type: Date,
      required: [true, "Date is required"],
      default: Date.now,
      index: true,
    },

    notes: {
      type: String,
      trim: true,
      maxlength: [500, "Notes cannot exceed 500 characters"],
      default: "",
    },

    // ─── Optional: Link to ledger ─────────────────────
    // If this transaction was a ledger payment
    ledgerRef: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Ledger",
      default: null,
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
// Most common queries
transactionSchema.index({ userId: 1, date: -1 });
transactionSchema.index({ userId: 1, type: 1, date: -1 });
transactionSchema.index({ userId: 1, category: 1 });
transactionSchema.index({ userId: 1, isDeleted: 1 });

// ─── PRE HOOKS ────────────────────────────────────────

// Filter deleted transactions
transactionSchema.pre(/^find/, function (next) {
  this.find({ isDeleted: { $ne: true } });
  next();
});

// ─── INSTANCE METHODS ─────────────────────────────────

// Soft delete
transactionSchema.methods.softDelete = async function () {
  this.isDeleted = true;
  this.deletedAt = Date.now();
  await this.save();
};

// ─── STATIC METHODS ───────────────────────────────────

// Get monthly summary for a user
transactionSchema.statics.getMonthlySummary = async function (
  userId,
  year,
  month
) {
  const startDate = new Date(year, month - 1, 1);
  const endDate = new Date(year, month, 0);

  return await this.aggregate([
    {
      $match: {
        userId: new mongoose.Types.ObjectId(userId),
        date: { $gte: startDate, $lte: endDate },
        isDeleted: { $ne: true },
      },
    },
    {
      $group: {
        _id: "$type",
        total: { $sum: "$amount" },
        count: { $sum: 1 },
      },
    },
  ]);
};

// ─── VIRTUAL FIELDS ───────────────────────────────────
transactionSchema.virtual("formattedDate").get(function () {
  return this.date.toLocaleDateString("en-IN", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
});

// ─── TO JSON ──────────────────────────────────────────
transactionSchema.set("toJSON", {
  virtuals: true,
  transform: function (doc, ret) {
    delete ret.__v;
    delete ret.isDeleted;
    delete ret.deletedAt;
    return ret;
  },
});

export const Transaction = mongoose.model("Transaction", transactionSchema);