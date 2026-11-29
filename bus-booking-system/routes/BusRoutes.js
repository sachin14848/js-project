const express = require('express');
const busController = require('../controllers/busControllers');

const router = express.Router();

router.post('/', busController.createBus);

module.exports = router;