import dotenv from "dotenv";
import { app } from "./app.js";
import connectDB from "./db/index.js";

// ─── Load Environment Variables ────────────────────
dotenv.config({
  path: "./.env",
});

const PORT = process.env.PORT || 8000;

// ─── Connect DB → Then Start Server ───────────────
connectDB()
  .then(() => {
    app.on("error", (error) => {
      console.error("❌ Server error:", error);
      throw error;
    });

    app.listen(PORT, () => {
      console.log(`🚀 Server is running at port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error("❌ MongoDB connection failed:", err);
    process.exit(1);
  });