const createPayment = (req, res) => {
  const { userId, bookingId, amount } = req.body;
  // Here you would typically call a service to handle the payment logic
  res.send(`Payment of ${amount} received for user ${userId} for booking ${bookingId}`);
};

module.exports = {
  createPayment,
};