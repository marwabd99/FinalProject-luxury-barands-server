import Cart from "../models/CartModel.js";

// =====================
// שליפת עגלה למשתמש
// =====================
export const getCart = async (req, res) => {
  const userId = req.user.id;
  const cart = await Cart.findOne({ user: userId }).populate("items.product");
  if (!cart) return res.json({ items: [] });
  res.json({ items: cart.items });
};

// =====================
// הוספת מוצר לעגלה
// =====================
export const addToCart = async (req, res) => {
  const userId = req.user.id;
  const { productId, quantity } = req.body;

  let cart = await Cart.findOne({ user: userId });
  if (!cart) cart = await Cart.create({ user: userId, items: [] });

  const itemIndex = cart.items.findIndex(
    (item) => item.product.toString() === productId
  );
  if (itemIndex > -1) {
    cart.items[itemIndex].quantity += quantity;
  } else {
    cart.items.push({ product: productId, quantity });
  }

  await cart.save();
  await cart.populate("items.product");
  res.json({ items: cart.items });
};

// =====================
// הסרת מוצר מהעגלה
// =====================
export const removeFromCart = async (req, res) => {
  const userId = req.user.id;
  const productId = req.params.id;

  let cart = await Cart.findOne({ user: userId });
  if (!cart) return res.status(400).json({ message: "עגלה ריקה" });

  cart.items = cart.items.filter(
    (item) => item.product.toString() !== productId
  );

  await cart.save();
  await cart.populate("items.product");
  res.json({ items: cart.items });
};

// =====================
// ניקוי כל העגלה
// =====================
export const clearCart = async (req, res) => {
  const userId = req.user.id;
  let cart = await Cart.findOne({ user: userId });
  if (!cart) cart = await Cart.create({ user: userId, items: [] });

  cart.items = [];
  await cart.save();
  res.json({ items: [] });
};
