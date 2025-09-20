import mongoose from "mongoose";


const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    description: { type: String },
    price: { type: Number, required: true },
    image: { type: String },
    stock: { type: Number, required: true, min: 0 }, // מלאי חייב להיות 0 או יותר
    isBestSeller: { type: Boolean, required: true },
    category: { type: String, required: true },
  },
  { timestamps: true }
);

const Product = mongoose.model("Product", productSchema);
export default Product;
