const bookingRoutes = require('./BookingRoutes');
const busRoutes = require('./BusRoutes');
const userRoutes = require('./userRoutes');
const paymentRoutes = require('./PaymentRoutes');

module.exports = {
    BookingRoutes: bookingRoutes,
    BusRoutes: busRoutes,
    userRoutes: userRoutes,
    PaymentRoutes: paymentRoutes
}