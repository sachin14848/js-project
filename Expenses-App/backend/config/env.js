const path = require("path");
const dotenv = require("dotenv");

const envPath = path.resolve(process.cwd(), ".env");

const result = dotenv.config({ path: envPath });

if (result.error) {
  console.error("ENV loading error: ", result.error);
}

module.exports = process.env;