const express = require("express");
const { isPremiumFeature } = require("../controllers/user-controller");
const authorization = require("../middleware/authentication");

const router = express.Router();

router.get("/isPremiumFeature", authorization, isPremiumFeature);

module.exports = router;
