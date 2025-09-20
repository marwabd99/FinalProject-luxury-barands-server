// Middleware לבדיקת הרשאות אדמין (לא חוסם משתמש רגיל)
export const adminOnly = (req, res, next) => {
  if (req.user) {
    req.isAdmin = true; // דגל שמראה אם המשתמש אדמין
  } else {
    req.isAdmin = false;
  }
  next(); // ממשיכים תמיד, לא חוסמים
};
