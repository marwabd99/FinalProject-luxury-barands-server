import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import path from "path";

// Routes
import productsRoutes from "./routes/productRoutes.js";
import authRoutes from "./routes/authRoutes.js"; // רישום והתחברות
import userRoutes from "./routes/userRoutes.js"; // CRUD למשתמשים (Admin בלבד)
import orderRoutes from "./routes/orderRoutes.js";
import cartRoutes from "./routes/cartRoutes.js";

// Middleware
import { verifyToken } from "./middleware/verifyToken.js";
import { adminOnly } from "./middleware/adminOnly.js";
import handleErrors from "./middleware/handleErrors.js";

dotenv.config();
const app = express();
const PORT = process.env.PORT || 5000;

// =======================
// Middleware בסיסיים
// =======================
app.use(cors());
app.use(express.json());

// =======================
// חיבור ל-MongoDB
// =======================
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB connected"))
  .catch((err) => console.error("❌ MongoDB connection error:", err));

// =======================
// נקודת בדיקה
// =======================
app.get("/", (req, res) => {
  res.send("API is running...");
});

// =======================
// תיקיית uploads
// =======================
app.use("/uploads", express.static(path.join(path.resolve(), "uploads")));

// =======================
// חיבור ה-Routes
// =======================

// רישום והתחברות
app.use("/api/auth", authRoutes);

// CRUD למשתמשים (Admin בלבד)
app.use("/api/users", userRoutes);

// מוצרים, הזמנות, עגלות
app.use("/api/products", productsRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/cart", cartRoutes);

// =======================
// ראוטים פרטיים לדוגמה
// =======================
app.get("/api/private", verifyToken, (req, res) => {
  res.json({ message: `שלום ${req.user.email}, זה ראוט פרטי!` });
});

// ראוט אדמין למחיקת מוצר (דוגמה)
app.delete(
  "/api/admin/delete-product/:id",
  verifyToken,
  adminOnly,
  (req, res) => {
    res.json({ message: `המוצר ${req.params.id} נמחק על ידי אדמין.` });
  }
);

// =======================
// טיפול בשגיאות גלובלי
// =======================
app.use(handleErrors);

// =======================
// הפעלת השרת
// =======================
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
