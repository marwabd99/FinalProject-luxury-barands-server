import express from "express";
import {
  createOrder,
  getMyOrders,
  getAllOrders,
  getOrderById,
  togglePaid,
  toggleShipped,
} from "../controllers/orderController.js";
import { verifyToken } from "../middleware/verifyToken.js";
import { adminOnly } from "../middleware/adminOnly.js";

const router = express.Router();

// יצירת הזמנה חדשה
router.post("/", verifyToken, createOrder);

// שליפת הזמנות של המשתמש המחובר
router.get("/my-orders", verifyToken, getMyOrders);

// שליפת כל ההזמנות (Admin בלבד)
router.get("/", verifyToken, adminOnly, getAllOrders);

// שליפת הזמנה לפי מזהה
router.get("/:id", verifyToken, getOrderById);

// עדכון סטטוס תשלום
router.patch("/:id/togglePaid", verifyToken, adminOnly, togglePaid);

// עדכון סטטוס משלוח
router.patch("/:id/toggleShipped", verifyToken, adminOnly, toggleShipped);

export default router;
