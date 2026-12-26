const Perfume = require("../models/Perfume");
const Order = require("../models/Order");

exports.getKpis = async (req, res) => {
  try {
    const [perfumes, orders] = await Promise.all([Perfume.find(), Order.find()]);

    const revenue = orders
      .filter((o) => o.status !== "pending")
      .reduce((sum, o) => sum + (o.total || 0), 0);

    const totalViews = perfumes.reduce((sum, p) => sum + (p.views || 0), 0);

    const topProducts = [...perfumes]
      .sort((a, b) => (b.views || 0) - (a.views || 0))
      .slice(0, 5);

    res.json({
      productsCount: perfumes.length,
      ordersCount: orders.length,
      revenue,
      totalViews,
      topProducts
    });
  } catch {
    res.status(500).json({ message: "Erreur calcul KPI" });
  }
};