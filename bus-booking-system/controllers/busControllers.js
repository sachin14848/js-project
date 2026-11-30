const db = require("../utils/db-connection");
const { sendErrorResponse, sendSuccessResponse } = require("../utils/response");

const createBus = (req, res) => {
  const { busNumber, totalSeats, availableSeats } = req.body;
  // Here you would typically call a service to handle the bus creation logic
  const insertQuery =
    "INSERT INTO buses (busNumber, totalSeats, AvailableSeats) VALUES (?, ?, ?)";
  db.execute(
    insertQuery,
    [busNumber, totalSeats, availableSeats ? availableSeats : totalSeats],
    (err, result) => {
      if (err) {
        console.Error("Error : ", err);
        return sendErrorResponse(res, { message: err.message });
      }
      console.log("Bus Data Added!");
      return sendSuccessResponse(res);
    },
  );
};

const getAllBuses = (req, res) => {
  const insertQuery =
    "SELECT * from buses";
  db.execute(
    insertQuery,
    (err, result) => {
      if (err) {
        console.Error("Error : ", err);
        return sendErrorResponse(res, { message: err.message });
      }
      console.log("Bus Data Added!");
      return sendSuccessResponse(res, result);
    },
  );
};

const getAvailableBuses = (req, res)=> {
    const seats = req.params.seats;
    const insertQuery =
    "SELECT * from buses where availableSeats >= ?";
  db.execute(
    insertQuery,
    [seats],
    (err, result) => {
      if (err) {
        console.Error("Error : ", err);
        return sendErrorResponse(res, { message: err.message });
      }
      console.log("Bus Data Added!");
      return sendSuccessResponse(res, result);
    },
  );
}

module.exports = {
  createBus,
  getAllBuses,
  getAvailableBuses
};
