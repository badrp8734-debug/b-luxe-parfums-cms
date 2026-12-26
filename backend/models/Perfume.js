const mongoose = require("mongoose");

const perfumeSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    brand: { type: String, default: "B-Luxe", trim: true },
    price: { type: Number, required: true, min: 0 },
    stock: { type: Number, default: 10, min: 0 },
    image: { type: String, default: "" },
    notes: { type: String, default: "" },
    seoDescription: { type: String, default: "" },
    views: { type: Number, default: 0 }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Perfume", perfumeSchema);