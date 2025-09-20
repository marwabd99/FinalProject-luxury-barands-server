import jwt from "jsonwebtoken";

export const verifyToken = (req, res, next) => {
  let token;

  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith("Bearer")
  ) {
    try {
      token = req.headers.authorization.split(" ")[1];

      // מפענחים את ה-JWT
      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      // שומרים את פרטי המשתמש בבקשה
      req.user = decoded;

      next();
    } catch (err) {
      res.status(401).json({ message: "Token לא תקין" });
    }
  } else {
    res.status(401).json({ message: "לא סופק Token" });
  }
};
