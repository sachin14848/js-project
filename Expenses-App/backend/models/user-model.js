const { DataTypes } = require("sequelize");
const db = require("../utils/db-connection");

const User = db.define("User", {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  name: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  email: {
    type: DataTypes.STRING,
    unique: true,
    allowNull: false,
  },
  password: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  totalExpenses: {
    type: DataTypes.DOUBLE,
    defaultValue: 0
  },
});

module.exports = User;
