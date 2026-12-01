const db = require("../utils/db-connection");
const BusModel = require("../models/bus-model");
const { sendErrorResponse, sendSuccessResponse } = require("../utils/response");

const createBus = async (req, res) => {
  const { busNumber, totalSeats, availableSeats } = req.body;
  // Here you would typically call a service to handle the bus creation logic
  try {
    const newBus = await BusModel.create({
      busNumber,
      totalSeats,
      availableSeats,
    });
    return sendSuccessResponse(res, newBus);
  } catch (error) {
    return sendErrorResponse(res, { message: error.message });
  }
};

const getAllBuses = async (req, res) => {
 try {
   const buses = await BusModel.findAll();
   return sendSuccessResponse(res, buses);
 } catch (error) {
   return sendErrorResponse(res, { message: error.message });
 }
};

const getAvailableBuses = async (req, res) => {
  const seats = req.params.seats;
  try {
    const buses = await BusModel.findAll({
      where: {
        availableSeats: {
          [require("sequelize").Op.gte]: seats
        }
      }
    });
    return sendSuccessResponse(res, buses);
  } catch (error) {
    return sendErrorResponse(res, { message: error.message });
  }
};

module.exports = {
  createBus,
  getAllBuses,
  getAvailableBuses,
};
