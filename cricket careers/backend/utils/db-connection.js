const { Sequelize } = require("sequelize");

const sequelize = new Sequelize("testdb", "root", "root123", {
  host: "localhost",
  dialect: "mysql",
});

(() => {
  try {
    const connection = sequelize.authenticate();
    console.log("Connection has been established successfully.");
  } catch (error) {
    console.error("Unable to connect to the database:", error);
  }
})();

module.exports = sequelize;
