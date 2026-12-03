const busModel = require("./bus-model");
const bookingModel = require("./booking-model");
const userModel = require("./user-model");

// Define associations one-to-many relationship between User and Booking
userModel.hasMany(bookingModel, { foreignKey: "userId" });
bookingModel.belongsTo(userModel, { foreignKey: "userId" });

// Define associations one-to-many relationship between Bus and Booking
busModel.hasMany(bookingModel, { foreignKey: "busId" });
bookingModel.belongsTo(busModel, { foreignKey: "busId" });

module.exports = {
  busModel,
  bookingModel,
  userModel,
};