import express from "express";
import {
  getAllUsers,
  deleteUser,
  toggleAdmin,
} from "../controllers/authController.js";
import { verifyToken } from "../middleware/verifyToken.js";
import { adminOnly } from "../middleware/adminOnly.js";

const router = express.Router();

// ראוטים למנהל בלבד
router.get("/", verifyToken, adminOnly, getAllUsers);
router.delete("/:id", verifyToken, adminOnly, deleteUser);
router.patch("/:id/toggleAdmin", verifyToken, adminOnly, toggleAdmin);

export default router;
