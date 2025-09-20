import Order from "../models/OrderModel.js";

// יצירת הזמנה חדשה
export const createOrder = async (req, res) => {
  try {
    const { products, shippingAddress, totalPrice } = req.body;
    if (!products || products.length === 0)
      return res
        .status(400)
        .json({ message: "לא ניתן ליצור הזמנה ללא מוצרים" });

    const order = new Order({
      products,
      buyer: req.user.id,
      shippingAddress,
      totalPrice,
    });

    const savedOrder = await order.save();
    res.status(201).json(savedOrder);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// שליפת כל ההזמנות של המשתמש
export const getMyOrders = async (req, res) => {
  try {
    const orders = await Order.find({ buyer: req.user.id })
      .populate("products.product", "name price image")
      .populate("buyer", "email");
    res.json(orders);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// שליפת כל ההזמנות (Admin)
export const getAllOrders = async (req, res) => {
  try {
    const orders = await Order.find()
      .populate("products.product", "name price image")
      .populate("buyer", "email");
    res.json(orders);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// שליפת הזמנה לפי ID
export const getOrderById = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id)
      .populate("products.product", "name price image")
      .populate("buyer", "email");
    if (!order) return res.status(404).json({ message: "הזמנה לא נמצאה" });
    res.json(order);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Toggle Paid
export const togglePaid = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);
    if (!order) return res.status(404).json({ message: "הזמנה לא נמצאה" });

    order.isPaid = req.body.isPaid;
    const updatedOrder = await order.save();
    res.json(updatedOrder);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Toggle Shipped
export const toggleShipped = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);
    if (!order) return res.status(404).json({ message: "הזמנה לא נמצאה" });

    order.isShipped = req.body.isShipped;
    const updatedOrder = await order.save();
    res.json(updatedOrder);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
