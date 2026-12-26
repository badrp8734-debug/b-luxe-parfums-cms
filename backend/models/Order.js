const mongoose = require("mongoose");

const orderItemSchema = new mongoose.Schema(
  {
    perfumeId: { type: mongoose.Schema.Types.ObjectId, ref: "Perfume" },
    name: { type: String, required: true },
    brand: { type: String, default: "" },
    price: { type: Number, required: true },
    quantity: { type: Number, required: true, min: 1 }
  },
  { _id: false }
);

const orderSchema = new mongoose.Schema(
  {
    customerName: { type: String, required: true, trim: true },
    customerEmail: { type: String, default: "client@b-luxe.ma", trim: true },
    phone: { type: String, required: true, trim: true },
    city: { type: String, default: "Fès", trim: true },
    address: { type: String, default: "", trim: true },
    items: { type: [orderItemSchema], required: true },
    total: { type: Number, required: true, min: 0 },
    status: {
      type: String,
      enum: ["en_attente", "confirmee", "expediee", "annulee"],
      default: "en_attente"
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Order", orderSchema);