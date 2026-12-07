const express = require('express');
const {createPayment, verifyPayment} = require('../controllers/payment-controller');

const router = express.Router();

router.post('/', createPayment);
router.get('/:orderId/verify', verifyPayment);

module.exports = router;
