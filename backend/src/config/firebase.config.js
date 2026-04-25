import admin from "firebase-admin";
import { readFileSync } from "fs";
import { resolve, dirname } from "path";
import { fileURLToPath } from "url";

// ─── ES Module fix for __dirname ───────────────────
const __dirname = dirname(fileURLToPath(import.meta.url));

// ─── Read Service Account ──────────────────────────
let serviceAccount;
try {
  serviceAccount = JSON.parse(
    readFileSync(
      resolve(__dirname, "../../firebase-service-account.json"),
      "utf8"
    )
  );
} catch (error) {
  console.error("❌ Firebase service account file not found:", error.message);
  process.exit(1);
}

// ─── Initialize Firebase Admin ─────────────────────
const initializeFirebase = () => {
  if (!admin.apps.length) {
    admin.initializeApp({
      credential: admin.credential.cert(serviceAccount),
    });
    console.log("✅ Firebase Admin initialized");
  }
  return admin;
};

export const firebaseAdmin = initializeFirebase();
export default admin;