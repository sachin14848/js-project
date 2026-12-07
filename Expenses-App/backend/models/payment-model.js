const { DataTypes } = require("sequelize");
const db = require("../utils/db-connection");

const Payment = db.define("Payment", {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  paymentId: {
    type: DataTypes.STRING,
    unique: true,
    allowNull: false,
  },
  orderId: {
    type: DataTypes.STRING,
    unique: true,
    allowNull: false,
  },
  amount: {
    type: DataTypes.FLOAT,
  },
  status: {
    type: DataTypes.STRING,
    allowNull: false,
  },
});

module.exports = Payment;
