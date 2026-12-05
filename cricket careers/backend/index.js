const express = require("express");
const db = require("./utils/db-connection");
const morgan = require('morgan');
const helmet = require('helmet');

const app = express();
const playerInfoRouter = require("./routers/player-info-routers");
const cors = require("cors");


app.use(express.json());
app.use(cors())
app.use(morgan('dev'));
app.use(helmet());
app.use("/api/players", playerInfoRouter);


const PORT = process.env.PORT || 4000;
db.sync({force: false}).then(() => {
  app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
  });
}).catch((error) => {
  console.error("Unable to connect to the database:", error);
});