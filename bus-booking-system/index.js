const express = require("express");
const mysql = require("mysql2");
const {
  BookingRoutes,
  BusRoutes,
  PaymentRoutes,
  userRoutes,
} = require("./routes");
const db = require("./utils/db-connection");

const app = express();

app.use(express.json());

app.get('/', (req, res) => {
    res.send('<h1>Welcome to the Bus Booking System API!</h1>');
});

app.use("/booking", BookingRoutes);
app.use("/bus", BusRoutes);
app.use("/user", userRoutes);
app.use("/payment", PaymentRoutes);

db.sync({ force: false })
  .then(() => {
    app.listen(4000, () => {
      console.log(`Server is running on http://localhost:4000`);
    });
  })
  .catch((err) => {
    console.error("Error : ", err);
  });
