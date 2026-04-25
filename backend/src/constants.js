// src/constants.js

export const DB_NAME = "finance-tracker";

// ─── Transaction ────────────────────────────────────
export const TRANSACTION_TYPES = Object.freeze({
  INCOME: "income",
  EXPENSE: "expense",
});

export const TRANSACTION_CATEGORIES = Object.freeze({
  // Expense categories
  FOOD: "food",
  TRANSPORT: "transport",
  SHOPPING: "shopping",
  ENTERTAINMENT: "entertainment",
  HEALTH: "health",
  EDUCATION: "education",
  RENT: "rent",
  UTILITIES: "utilities",
  TRAVEL: "travel",

  // Income categories
  SALARY: "salary",
  FREELANCE: "freelance",
  INVESTMENT: "investment",
  BUSINESS: "business",
  GIFT: "gift",

  // Common
  OTHER: "other",
});

// ─── Ledger ─────────────────────────────────────────
export const LEDGER_TYPES = Object.freeze({
  LEND: "lend",
  BORROW: "borrow",
});

export const LEDGER_STATUS = Object.freeze({
  PENDING: "pending",
  PARTIAL: "partial",   // ← new: partial payment done
  SETTLED: "settled",
  OVERDUE: "overdue",   // ← new: past due date
});

// ─── User ────────────────────────────────────────────
export const CURRENCIES = Object.freeze({
  INR: "INR",
  USD: "USD",
  EUR: "EUR",
  GBP: "GBP",
});

export const USER_ROLES = Object.freeze({
  ADMIN: "admin",
  USER: "user",
});

// ─── Pagination ──────────────────────────────────────
export const PAGINATION = Object.freeze({
  DEFAULT_PAGE: 1,
  DEFAULT_LIMIT: 10,
  MAX_LIMIT: 100,
});