const express = require("express");
const controller = require("../controllers/prediction.controller");

const router = express.Router();

router.get("/features", controller.getFeatures);
router.get("/health", controller.getHealth);
router.get("/ready", controller.getReady);
router.post("/predictions", controller.predict);

module.exports = router;
