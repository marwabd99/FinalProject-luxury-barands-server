// 📌 Middleware לטיפול בשגיאות גלובלי
const handleErrors = (err, req, res, next) => {
  // מדפיס לקונסול את ה-stack trace של השגיאה – עוזר לדיבוג
  console.error(err.stack);
  //Stack trace = רשימה של כל הקריאות לפונקציות שהובילו לשגיאה.

  // קובע את קוד הסטטוס לתגובה
  // אם עדיין קוד הסטטוס הוא 200 (כלומר לא שונה קודם) → הופך ל-500 (שגיאת שרת)
  const statusCode = res.statusCode === 200 ? 500 : res.statusCode;

  // שולח תגובת JSON עם פרטי השגיאה
  res.status(statusCode).json({
    message: err.message, // ההודעה של השגיאה
    // אם אנחנו בסביבת production, לא נשלח את ה-stack האמיתי (מסתיר מידע רגיש)
    // אחרת, שולחים את ה-stack כדי שנוכל לדבג
    stack: process.env.NODE_ENV === "production" ? "🥞" : err.stack,
  });
};

//אם אנחנו בסביבת פיתוח (development) → שולחים את ה-stack כדי שנוכל לדבג את השגיאה.

// מייצא את ה-middleware לשימוש בשרת Express
export default handleErrors;
