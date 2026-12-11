const { DataTypes } = require("sequelize");
const db = require("../utils/db-connection");

const Expense = db.define("Expense", {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  amount: {
    type: DataTypes.FLOAT,
    defaultValue: 0.00,
    allowNull: false,
  },
  desc: {
    type: DataTypes.STRING(500),
    allowNull: false,
  },
  note: {
    type: DataTypes.STRING(500),
  },
  category: {
    type: DataTypes.STRING,
    allowNull: false,
  },
});


module.exports = Expense;