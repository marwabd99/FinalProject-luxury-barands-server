import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    email: {
      type: String,
      required: true,
      unique: true, // כל משתמש חייב להיות עם אימייל ייחודי
    },
    password: {
      type: String,
      required: true, // סיסמה מוצפנת
    },
    isAdmin: {
      type: Boolean,
      default: false, // ברירת מחדל: לא אדמין
    },
  },
  {
    timestamps: true, // יוצר שדות createdAt ו-updatedAt אוטומטית
  }
);

const User = mongoose.model("User", userSchema);
export default User;
