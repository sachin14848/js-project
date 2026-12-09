const express = require("express");
const { forgetPassword } = require("../controllers/user-controller");
const router = express.Router();

router.post("/forgotpassword", forgetPassword);

module.exports = router;
