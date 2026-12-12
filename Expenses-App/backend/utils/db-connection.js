const { Sequelize } = require("sequelize");
const database = process.env.DATABASE_NAME;
const username = process.env.DATABASE_USERNAME;
const password = process.env.DATABASE_PASSWORD;
const host = process.env.DATABASE_HOST;
const dialect = process.env.DATABASE_DIALECT;
const port = process.env.DATABASE_PORT;
const fs = require('fs')
const path = require('path')

const sequelize = new Sequelize(database, username, password, {
  host,
  port,
  dialect,
  dialectOptions: {
    ssl: {
      ca: fs.readFileSync(path.join(__dirname, "../certs/global-bundle.pem")),
      rejectUnauthorized: true,
    },
  },
});

(async () => {
  try {
    await sequelize.authenticate();
    console.log("Database connected successfully!");
  } catch (error) {
    console.log("Error connecting database ", error);
  }
})();

module.exports = sequelize;
