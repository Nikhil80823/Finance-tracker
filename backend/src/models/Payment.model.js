import mongoose from "mongoose";

const paymentSchema = new mongoose.Schema(
  {
    // ─── Relations ────────────────────────────────────
    ledgerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Ledger",
      required: [true, "Ledger ID is required"],
      index: true,
    },

    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: [true, "User ID is required"],
      index: true,
    },

    // ─── Core Fields ──────────────────────────────────
    amount: {
      type: Number,
      required: [true, "Payment amount is required"],
      min: [0.01, "Amount must be greater than 0"],
      set: (val) => Math.round(val * 100) / 100,
    },

    date: {
      type: Date,
      default: Date.now,
      index: true,
    },

    note: {
      type: String,
      trim: true,
      maxlength: [300, "Note cannot exceed 300 characters"],
      default: "",
    },

    // ─── Soft Delete ──────────────────────────────────
    isDeleted: {
      type: Boolean,
      default: false,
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
paymentSchema.index({ ledgerId: 1, date: -1 });
paymentSchema.index({ userId: 1, date: -1 });

// ─── PRE HOOKS ────────────────────────────────────────

// Filter deleted payments
paymentSchema.pre(/^find/, function (next) {
  this.find({ isDeleted: { $ne: true } });
  next();
});

// ─── POST HOOKS ───────────────────────────────────────

// After payment saved → update ledger remainingAmount
paymentSchema.post("save", async function (doc) {
  try {
    const Ledger = mongoose.model("Ledger");
    const ledger = await Ledger.findById(doc.ledgerId);

    if (ledger) {
      await ledger.applyPayment(doc.amount);
    }
  } catch (error) {
    console.error("Error updating ledger after payment:", error);
  }
});

// ─── INSTANCE METHODS ─────────────────────────────────

// Soft delete payment
paymentSchema.methods.softDelete = async function () {
  this.isDeleted = true;
  this.deletedAt = Date.now();
  await this.save();
};

// ─── VIRTUAL FIELDS ───────────────────────────────────
paymentSchema.virtual("formattedDate").get(function () {
  return this.date.toLocaleDateString("en-IN", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
});

// ─── TO JSON ──────────────────────────────────────────
paymentSchema.set("toJSON", {
  virtuals: true,
  transform: function (doc, ret) {
    delete ret.__v;
    delete ret.isDeleted;
    delete ret.deletedAt;
    return ret;
  },
});

export const Payment = mongoose.model("Payment", paymentSchema);