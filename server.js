const path = require("path");
const express = require("express");
const cors = require("cors");
require("dotenv").config({ path: path.join(__dirname, "backend", ".env") });

const connectDB = require("./backend/config/db");

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, "frontend")));

// Connexion DB assurée avant les routes API (utile sur Vercel serverless)
app.use("/api", async (req, res, next) => {
  try {
    await connectDB();
    next();
  } catch (err) {
    next(err);
  }
});

app.use("/api/perfumes", require("./backend/routes/perfumeRoutes"));
app.use("/api/orders", require("./backend/routes/orderRoutes"));
app.use("/api/content", require("./backend/routes/contentRoutes"));
app.use("/api/stats", require("./backend/routes/statsRoutes"));

app.get("/api/health", (req, res) => {
  res.json({ status: "ok", database: "CMS-Ecommerce_Badr" });
});

app.get("/", (req, res) => {
  res.redirect("/html/index.html");
});

app.get(/.*/, (req, res) => {
  if (req.path.startsWith("/api/")) {
    return res.status(404).json({ error: "Route API introuvable" });
  }
  res.sendFile(path.join(__dirname, "frontend", "html", "index.html"));
});

app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ message: err.message || "Erreur serveur interne" });
});

if (require.main === module) {
  connectDB()
    .then(() => {
      app.listen(PORT, () => {
        console.log(`Serveur B-Luxe actif sur http://localhost:${PORT}`);
      });
    })
    .catch((err) => {
      console.error("Erreur connexion DB:", err);
      process.exit(1);
    });
}

module.exports = app;