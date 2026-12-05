const {DataTypes} = require('sequelize');
const db = require('../utils/db-connection');

const PlayerInfo = db.define('PlayerInfo', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  name: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  age: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  country: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  role: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  birthPlace: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  matches: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  runs: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  wkt: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  centuries: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  halfCenturies: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  career: {
    type: DataTypes.TEXT,
  },
  avg: {
    type: DataTypes.FLOAT,
    allowNull: false,
  },
});

module.exports = PlayerInfo;