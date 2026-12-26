const mongoose = require("mongoose");

const contentSchema = new mongoose.Schema(
  {
    key: { type: String, required: true, unique: true, default: "home" },
    heroTitle: { type: String, default: "B-Luxe Parfums" },
    heroSubtitle: { type: String, default: "Signatures olfactives d'exception" },
    bannerText: { type: String, default: "Livraison offerte dès 800 MAD" }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Content", contentSchema);