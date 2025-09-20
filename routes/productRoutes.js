import express from "express";
import multer from "multer";
import {
  getProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
  getBestSellers,
  createManyProducts,
  createManyBestSellers,
  getWomenProducts,
  getMenProducts,
  getKidsProducts,
  getSaleProducts,
  addSaleProduct,
  createManySaleProducts,
} from "../controllers/productController.js";

import { verifyToken } from "../middleware/verifyToken.js";
import { adminOnly } from "../middleware/adminOnly.js";

const router = express.Router();

// =======================
// multer להעלאת תמונות
// =======================
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, "uploads/"),
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
    cb(null, uniqueSuffix + "-" + file.originalname);
  },
});
const upload = multer({ storage });

// =======================
// Routes ציבוריים
// =======================
router.get("/bestsellers", getBestSellers);
router.get("/women", getWomenProducts);
router.get("/men", getMenProducts);
router.get("/kids", getKidsProducts);
router.get("/sale", getSaleProducts); // עם pagination
router.get("/:id", getProductById); 
router.get("/", getProducts);

// =======================
// Routes Admin בלבד
// =======================
router.post("/", verifyToken, adminOnly, upload.single("image"), createProduct);
router.post("/bulk", verifyToken, adminOnly, createManyProducts);
router.post("/bestsellers/bulk", verifyToken, adminOnly, createManyBestSellers);
router.post(
  "/sale",
  verifyToken,
  adminOnly,
  upload.single("image"),
  addSaleProduct
); // מוצר SALE אחד
router.post("/sale/bulk", verifyToken, adminOnly, createManySaleProducts); // bulk insert SALE

router.put(
  "/:id",
  verifyToken,
  adminOnly,
  upload.single("image"),
  updateProduct
);
router.delete("/:id", verifyToken, adminOnly, deleteProduct);

export default router;
