const express = require('express');
const bookingController = require('../controllers/bookingControllers');

const router = express.Router();

router.post('/', bookingController.createBooking);
router.get('/', bookingController.getAllBookings);
router.get('/:bookingId', bookingController.getBookingById);
router.get('/user/:userId', bookingController.getBookingsByUserId);
router.get('/bus/:busId', bookingController.getBookingsByBusId);    

module.exports = router;