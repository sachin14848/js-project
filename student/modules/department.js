const { DataTypes } = require("sequelize");
const db = require("../utils/db-connection");

const departmentModel = db.define("Department", {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  name: {
    type: DataTypes.STRING,
    allowNull: false,
  },
});

module.exports = departmentModel;
