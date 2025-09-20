import Product from "../models/ProductModel.js";

// =======================
// שליפת כל המוצרים
// =======================
export const getProducts = async (req, res) => {
  try {
    const products = await Product.find();
    res.json(products);
  } catch (err) {
    console.error("Error in getProducts:", err);
    res.status(500).json({ message: "שגיאה בטעינת כל המוצרים" });
  }
};

// =======================
// שליפת מוצר לפי ID
// =======================
export const getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ message: "Product not found" });
    res.json(product);
  } catch (err) {
    console.error("Error in getProductById:", err);
    res.status(500).json({ message: "שגיאה בטעינת המוצר" });
  }
};

// =======================
// יצירת מוצר חדש
// =======================
export const createProduct = async (req, res) => {
  try {
    const { name, description, price, stock, isBestSeller, category, image } =
      req.body;

    const newProduct = new Product({
      name,
      description,
      price,
      image: req.file?.path || image,
      stock,
      isBestSeller,
      category,
    });

    await newProduct.save();
    res.status(201).json(newProduct);
  } catch (err) {
    console.error("Error in createProduct:", err);
    res.status(400).json({ message: err.message });
  }
};

// =======================
// עדכון מוצר
// =======================
export const updateProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ message: "Product not found" });

    product.name = req.body.name || product.name;
    product.description = req.body.description || product.description;
    product.price = req.body.price || product.price;
    product.image = req.file?.path || req.body.image || product.image;

    // ✅ תיקון - מאפשר עדכון מלאי גם ל־0
    product.stock =
      req.body.stock !== undefined ? req.body.stock : product.stock;

    product.isBestSeller =
      req.body.isBestSeller !== undefined
        ? req.body.isBestSeller
        : product.isBestSeller;

    product.category = req.body.category || product.category;

    await product.save();
    res.json(product);
  } catch (err) {
    console.error("Error in updateProduct:", err);
    res.status(400).json({ message: err.message });
  }
};

// =======================
// מחיקת מוצר
// =======================
export const deleteProduct = async (req, res) => {
  try {
    const deletedProduct = await Product.findByIdAndDelete(req.params.id);
    if (!deletedProduct)
      return res.status(404).json({ message: "Product not found" });
    res.json({ message: "Product deleted successfully" });
  } catch (err) {
    console.error("Error in deleteProduct:", err);
    res.status(500).json({ message: err.message });
  }
};

// =======================
// שליפת Best Sellers
// =======================
export const getBestSellers = async (req, res) => {
  try {
    const bestSellers = await Product.find({ isBestSeller: true });
    res.json(bestSellers);
  } catch (err) {
    console.error("Error in getBestSellers:", err);
    res.status(500).json({ message: "שגיאה בטעינת המוצרים מהשרת" });
  }
};

// =======================
// יצירת כמה Best Sellers
// =======================
export const createManyBestSellers = async (req, res) => {
  try {
    const products = req.body;
    if (!Array.isArray(products) || products.length === 0)
      return res
        .status(400)
        .json({ message: "Body must be a non-empty array" });

    const bestSellers = products.map((p) => ({ ...p, isBestSeller: true }));
    const inserted = await Product.insertMany(bestSellers);
    res.status(201).json(inserted);
  } catch (err) {
    console.error("Error in createManyBestSellers:", err);
    res.status(500).json({ message: err.message });
  }
};

// =======================
// יצירת כמה מוצרים רגילים
// =======================
export const createManyProducts = async (req, res) => {
  try {
    const products = req.body;
    if (!Array.isArray(products))
      return res.status(400).json({ message: "יש לשלוח מערך של מוצרים" });

    const inserted = await Product.insertMany(products);
    res.status(201).json(inserted);
  } catch (err) {
    console.error("Error in createManyProducts:", err);
    res.status(500).json({ message: err.message });
  }
};

// =======================
// מוצרים לנשים עם pagination
// =======================
export const getWomenProducts = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 6;

    const count = await Product.countDocuments({ category: "women" });
    const products = await Product.find({ category: "women" })
      .skip((page - 1) * limit)
      .limit(limit);

    res.json({
      products,
      totalPages: Math.ceil(count / limit),
      currentPage: page,
    });
  } catch (err) {
    console.error("Error in getWomenProducts:", err);
    res.status(500).json({ message: "שגיאה בטעינת המוצרים לנשים" });
  }
};

// =======================
// מוצרים לגברים עם pagination
// =======================
export const getMenProducts = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 6;

    const count = await Product.countDocuments({ category: "men" });
    const products = await Product.find({ category: "men" })
      .skip((page - 1) * limit)
      .limit(limit);

    res.json({
      products,
      totalPages: Math.ceil(count / limit),
      currentPage: page,
    });
  } catch (err) {
    console.error("Error in getMenProducts:", err);
    res.status(500).json({ message: err.message });
  }
};

// =======================
// מוצרים לילדים עם pagination
// =======================
export const getKidsProducts = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 6;

    const skip = (page - 1) * limit;
    const total = await Product.countDocuments({ category: "kids" });
    const products = await Product.find({ category: "kids" })
      .skip(skip)
      .limit(limit);

    res.json({
      products,
      totalPages: Math.ceil(total / limit),
      currentPage: page,
    });
  } catch (err) {
    console.error("Error in getKidsProducts:", err);
    res.status(500).json({ message: err.message });
  }
};

// =======================
// מוצרים ב-SALE עם pagination
// =======================
export const getSaleProducts = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 6;

    const skip = (page - 1) * limit;
    const total = await Product.countDocuments({ category: "sale" });
    const products = await Product.find({ category: "sale" })
      .skip(skip)
      .limit(limit);

    res.json({
      products,
      totalPages: Math.ceil(total / limit),
      currentPage: page,
    });
  } catch (err) {
    console.error("Error in getSaleProducts:", err);
    res.status(500).json({ message: err.message });
  }
};

// =======================
// הוספת מוצר SALE
// =======================
export const addSaleProduct = async (req, res) => {
  try {
    const product = new Product({ ...req.body, category: "sale" });
    const saved = await product.save();
    res.status(201).json(saved);
  } catch (err) {
    console.error("Error in addSaleProduct:", err);
    res.status(400).json({ message: err.message });
  }
};

// =======================
// הוספת כמה מוצרי SALE
// =======================
export const createManySaleProducts = async (req, res) => {
  try {
    const products = req.body;
    if (!Array.isArray(products) || products.length === 0)
      return res
        .status(400)
        .json({ message: "Body must be a non-empty array" });

    const saleProducts = products.map((p) => ({ ...p, category: "sale" }));
    const inserted = await Product.insertMany(saleProducts);
    res.status(201).json(inserted);
  } catch (err) {
    console.error("Error in createManySaleProducts:", err);
    res.status(500).json({ message: err.message });
  }
};
