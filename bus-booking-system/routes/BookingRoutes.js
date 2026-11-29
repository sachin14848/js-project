const express = require('express');
const bookingController = require('../controllers/bookingControllers');

const router = express.Router();

router.post('/', bookingController.createBooking);

module.exports = router;