const express = require("express");
const router = express.Router();
const ctrl = require("../controllers/perfumeController");

router.get("/", ctrl.getPerfumes);
router.get("/:id", ctrl.getPerfumeById);
router.post("/", ctrl.createPerfume);
router.put("/:id", ctrl.updatePerfume);
router.delete("/:id", ctrl.deletePerfume);

module.exports = router;