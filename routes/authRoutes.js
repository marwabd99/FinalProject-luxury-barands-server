import express from "express";
import {
  registerUser,
  loginUser,
  getAllUsers,
  deleteUser,
  toggleAdmin,
} from "../controllers/authController.js";
import { verifyToken } from "../middleware/verifyToken.js";
import { adminOnly } from "../middleware/adminOnly.js";

const router = express.Router();

// =======================
// רישום והתחברות
// =======================
router.post("/register", registerUser);
router.post("/login", loginUser);

// =======================
// ראוטים מוגנים
// =======================
router.get("/protected", verifyToken, (req, res) => {
  res.json({ message: `שלום ${req.user.email}, יש לך גישה לנתונים מוגנים.` });
});

router.get("/admin-only", verifyToken, adminOnly, (req, res) => {
  res.json({ message: "ברוך הבא Admin, יש לך גישה מלאה." });
});

// =======================
// ראוטים למנהל בלבד
// =======================
router.get("/users", verifyToken, adminOnly, getAllUsers);
router.delete("/users/:id", verifyToken, adminOnly, deleteUser);
router.patch("/users/:id/toggleAdmin", verifyToken, adminOnly, toggleAdmin);

export default router;
