const express = require("express");
const router = express.Router();
const playerInfoController = require("../controllers/player-info-controller");

router.post("/", playerInfoController.createPlayerInfo);
router.put("/:id", playerInfoController.updatePlayerInfo);
router.get("/:id", playerInfoController.getPlayerInfo);
router.delete("/:id", playerInfoController.deletePlayerInfo);
router.get("", playerInfoController.getAllPlayerInfo);
router.get("/search", playerInfoController.searchPlayerInfo);

module.exports = router;