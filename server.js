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

connectDB().then(() => {
    app.listen(PORT, () => {
        console.log(`Serveur B-Luxe actif sur http://localhost:${PORT}`);
    });
});