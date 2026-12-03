const {DataTypes} = require('sequelize');
const db = require('../utils/db-connection');

const courseModel = db.define('Course', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  name: {
    type: DataTypes.STRING,
    allowNull: false
  },
});

module.exports = courseModel;