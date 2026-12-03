const {DataTypes} = require('sequelize');

const db = require('../utils/db-connection');

const identityCardModel = db.define('IdentityCard', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  cardNumber: {
    type: DataTypes.STRING,
    allowNull: false
  },
});

module.exports = identityCardModel;