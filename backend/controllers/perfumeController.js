const Perfume = require("../models/Perfume");

exports.getPerfumes = async (req, res) => {
  try {
    const items = await Perfume.find().sort({ createdAt: -1 });
    res.json(items);
  } catch {
    res.status(500).json({ message: "Erreur serveur" });
  }
};

exports.getPerfumeById = async (req, res) => {
  try {
    const item = await Perfume.findByIdAndUpdate(
      req.params.id,
      { $inc: { views: 1 } },
      { new: true }
    );
    if (!item) return res.status(404).json({ message: "Parfum introuvable" });
    res.json(item);
  } catch {
    res.status(400).json({ message: "Identifiant invalide" });
  }
};

exports.createPerfume = async (req, res) => {
  try {
    const created = await Perfume.create(req.body);
    res.status(201).json(created);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

exports.updatePerfume = async (req, res) => {
  try {
    const updated = await Perfume.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });
    if (!updated) return res.status(404).json({ message: "Parfum introuvable" });
    res.json(updated);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

exports.deletePerfume = async (req, res) => {
  try {
    const deleted = await Perfume.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: "Parfum introuvable" });
    res.json({ message: "Parfum supprimé" });
  } catch {
    res.status(400).json({ message: "Identifiant invalide" });
  }
};