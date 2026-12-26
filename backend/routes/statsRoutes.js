const express = require("express");
const router = express.Router();
const ctrl = require("../controllers/statsController");

router.get("/kpis", ctrl.getKpis);

module.exports = router;