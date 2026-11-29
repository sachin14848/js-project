const createBooking = (req, res) => {
  const { userId, busId, seatNumber } = req.body;
  // Here you would typically call a service to handle the booking logic
  res.send(`Booking created for user ${userId} on bus ${busId} for seat ${seatNumber}`);
};

module.exports = {
  createBooking,
};