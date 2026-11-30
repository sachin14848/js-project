const express = require("express");
const { createBus, getAllBuses, getAvailableBuses} = require("../controllers/busControllers");

const router = express.Router();

router.post("/", createBus);
router.get("/", getAllBuses);
router.get("/available/:seats", getAvailableBuses);

module.exports = router;
