const { DataTypes } = require("sequelize");
const db = require("../utils/db-connection");

const ForgotPasswordRequests = db.define("ForgotPasswordRequests", {
  id: {
    type: DataTypes.STRING,
    primaryKey: true,
  },
  isactive: {
    type: DataTypes.BOOLEAN,
    defaultValue: false,
  },
});

module.exports = ForgotPasswordRequests;
