const express = require("express");
const router = express.Router();
const Content = require("../models/Content");

router.get("/", async (req, res) => {
  try {
    let content = await Content.findOne({ key: "home" });
    if (!content) content = await Content.create({ key: "home" });
    res.json(content);
  } catch {
    res.status(500).json({ message: "Erreur serveur" });
  }
});

router.put("/", async (req, res) => {
  try {
    const content = await Content.findOneAndUpdate(
      { key: "home" },
      req.body,
      { new: true, upsert: true, runValidators: true }
    );
    res.json(content);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

module.exports = router;