import mongoose from "mongoose";

const productSchema = mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
    },
    price: {
      type: Number,
      required: true,
      min: 0,
    },
    cost: {
      type: Number,
      required: true,
      min: 0,
    },
    img: {
      type: String,
      required: true,
    },
    category: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
    },
    stock: {
      type: Number,
      required: true,
      min: 0,
      default:0
    },
    rating: {
    type: Number,
    min: 0,
    max: 5,
    default: 0
},
discount: {
  type: Number,
  min: 0,
  max: 90,
  default: 0
}
  },
  { timestamps: true, collection: "products" },
);
const Product = mongoose.model("Product", productSchema);
export default Product;
