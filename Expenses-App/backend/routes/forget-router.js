const express = require("express");
const { forgetPassword , activateLink, resetPassword} = require("../controllers/forgot-password-controller");
const router = express.Router();

router.post("/forgotpassword", forgetPassword);
router.get("/start/:id", activateLink);
router.post("/reset/:id", resetPassword);

module.exports = router;
