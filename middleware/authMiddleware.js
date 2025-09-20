import jwt from "jsonwebtoken";

// אימות JWT
export const verifyToken = (req, res, next) => {
  const token = req.headers.authorization?.split(" ")[1];
  //מחלק את המחרוזת למערך לפי הרווחים.-split

  if (!token) return res.status(401).json({ message: "לא קיים טוקן" });

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch (err) {
    res.status(401).json({ message: "טוקן לא תקין" });
  }
};

// בדיקה אם המשתמש הוא Admin
export const isAdmin = (req, res, next) => {
  if (req.user && req.user.isAdmin) {
    next();
  } else {
    res.status(403).json({ message: "גישה נדחתה - נדרש Admin" });
  }
};
