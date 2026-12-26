const express = require("express");
const Order = require("../models/Order");
const Perfume = require("../models/Perfume");
const { sendOrderEmail } = require("../utils/sendOrderEmail");

const router = express.Router();

router.get("/", async (req, res) => {
  try {
    const orders = await Order.find().sort({ createdAt: -1 });
    res.json(orders);
  } catch (err) {
    res.status(500).json({ message: "Erreur chargement commandes." });
  }
});

router.post("/", async (req, res) => {
  try {
    const { customerName, customerEmail, phone, city, address, perfumeId, quantity = 1 } = req.body;

    if (!customerName || !phone || !perfumeId) {
      return res.status(400).json({ message: "Nom, téléphone et produit obligatoires." });
    }

    const perfume = await Perfume.findById(perfumeId);
    if (!perfume) {
      return res.status(404).json({ message: "Parfum introuvable." });
    }

    const qty = Math.max(1, Number(quantity) || 1);
    if (perfume.stock < qty) {
      return res.status(400).json({ message: "Stock insuffisant." });
    }

    await Perfume.findByIdAndUpdate(perfume._id, { $inc: { stock: -qty } });

    const total = Number(perfume.price) * qty;

    const order = await Order.create({
      customerName,
      customerEmail: customerEmail || "client@b-luxe.ma",
      phone,
      city: city || "Fès",
      address: address || "",
      items: [
        {
          perfumeId: perfume._id,
          name: perfume.name,
          brand: perfume.brand,
          price: Number(perfume.price),
          quantity: qty
        }
      ],
      total,
      status: "en_attente"
    });

    try {
      await sendOrderEmail(order);
    } catch (mailErr) {
      console.error("Erreur envoi email commande:", mailErr.message);
    }

    res.status(201).json(order);
  } catch (err) {
    res.status(500).json({ message: err.message || "Erreur création commande." });
  }
});

router.patch("/:id/status", async (req, res) => {
  try {
    const { status } = req.body;
    const allowed = ["en_attente", "confirmee", "expediee", "annulee"];
    if (!allowed.includes(status)) {
      return res.status(400).json({ message: "Statut invalide." });
    }

    const updated = await Order.findByIdAndUpdate(req.params.id, { status }, { new: true });
    if (!updated) {
      return res.status(404).json({ message: "Commande introuvable." });
    }

    res.json(updated);
  } catch (err) {
    res.status(500).json({ message: "Erreur mise à jour statut." });
  }
});

module.exports = router;