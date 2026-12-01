const express = require("express");
const db = require("./utils/db-connection");
const appointmentRoutes = require("./routes/appointement-routes");
const cors = require("cors");

const app = express();
app.use(express.json());
app.use(cors({
    origin: 'http://127.0.0.1:5500', // Replace with your frontend URL
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    allowedHeaders: ['Content-Type', 'Authorization'],

}));

app.use("/api/appointments", appointmentRoutes);

db.sync({ force: false })
  .then(() => {
    console.log("Database synchronized successfully.");
    app.listen(4000, () => {
      console.log("Server is running on http://localhost:4000");
    });
  })
  .catch((error) => {
    console.error("Error synchronizing the database:", error);
  });