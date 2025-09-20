import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../models/UserModel.js";

// =======================
// רישום משתמש
// =======================
export const registerUser = async (req, res) => {
  const { email, password, isAdmin } = req.body;

  try {
    const existingUser = await User.findOne({ email });
    if (existingUser)
      return res.status(400).json({ message: "משתמש כבר קיים" });

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = await User.create({
      email,
      password: hashedPassword,
      isAdmin: isAdmin || false,
    });

    res
      .status(201)
      .json({ message: "המשתמש נוצר בהצלחה", userId: newUser._id });
  } catch (err) {
    res.status(500).json({ message: "שגיאת שרת", error: err.message });
  }
};

// =======================
// התחברות משתמש
// =======================
export const loginUser = async (req, res) => {
  const { email, password } = req.body;

  try {
    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ message: "פרטי התחברות שגויים" });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch)
      return res.status(400).json({ message: "פרטי התחברות שגויים" });

    const token = jwt.sign(
      { id: user._id, email: user.email, isAdmin: user.isAdmin },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    res.status(200).json({
      email: user.email,
      isAdmin: user.isAdmin,
      token,
    });
  } catch (err) {
    res.status(500).json({ message: "שגיאת שרת", error: err.message });
  }
};

// =======================
// שליפת כל המשתמשים (Admin בלבד)
// =======================
export const getAllUsers = async (req, res) => {
  try {
    const users = await User.find({}, { password: 0 }); // לא שולפים סיסמאות
    res.status(200).json(users);
  } catch (err) {
    res.status(500).json({ message: "שגיאת שרת", error: err.message });
  }
};

// =======================
// מחיקת משתמש (Admin בלבד)
// =======================
export const deleteUser = async (req, res) => {
  const { id } = req.params;
  try {
    const user = await User.findById(id);
    if (!user) return res.status(404).json({ message: "משתמש לא נמצא" });

    await user.deleteOne();
    res.status(200).json({ message: "משתמש נמחק בהצלחה" });
  } catch (err) {
    res.status(500).json({ message: "שגיאת שרת", error: err.message });
  }
};

// =======================
// החלפת סטטוס Admin למשתמש (Admin בלבד)
// =======================
export const toggleAdmin = async (req, res) => {
  const { id } = req.params;
  try {
    const user = await User.findById(id);
    if (!user) return res.status(404).json({ message: "משתמש לא נמצא" });

    user.isAdmin = !user.isAdmin;
    await user.save();

    res.status(200).json(user);
  } catch (err) {
    res.status(500).json({ message: "שגיאת שרת", error: err.message });
  }
};
