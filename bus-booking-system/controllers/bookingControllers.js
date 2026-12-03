const { sendSuccessResponse, sendErrorResponse } = require("../utils/response");
const bookingModel = require("../models/booking-model");

const createBooking = async (req, res) => {
  try {
    const { userId, busId, seatNumber, bookingDate } = req.body;
    const newBooking = await bookingModel.create({ userId, busId, seatNumber, bookingDate });
    return sendSuccessResponse(res, newBooking);
  } catch (error) {
    return sendErrorResponse(res, { message: error.message });
  }
};

const getAllBookings = async (req, res) => {
  try {
    const bookings = await bookingModel.findAll();
    return sendSuccessResponse(res, bookings);
  } catch (error) {
    return sendErrorResponse(res, { message: error.message });
  }
};

const getBookingById = async (req, res) => {
  const bookingId = req.params.bookingId;
  try {
    const booking = await bookingModel.findByPk(bookingId);
    if (!booking) {
      return sendErrorResponse(res, {
        message: "Booking not found",
        statusCode: 404,
      });
    }
    return sendSuccessResponse(res, booking);
  } catch (error) {
    return sendErrorResponse(res, { message: error.message });
  }
};

const getBookingsByUserId = async (req, res) => {
  const userId = req.params.userId;
  try {
    const bookings = await bookingModel.findAll({ where: { userId } });
    return sendSuccessResponse(res, bookings);
  } catch (error) {
    return sendErrorResponse(res, { message: error.message });
  }
};

const getBookingsByBusId = async (req, res) => {
  const busId = req.params.busId;
  try {
    const bookings = await bookingModel.findAll({ where: { busId } });
    return sendSuccessResponse(res, bookings);
  } catch (error) {
    return sendErrorResponse(res, { message: error.message });
  }
};

module.exports = {
  createBooking,
  getAllBookings,
  getBookingById,
  getBookingsByUserId,
  getBookingsByBusId,
};
