const express = require("express");
const expenseRouter = require("./routers/expense-router");
const db = require("./utils/db-connection");

const app = express();
app.use(express.json());

app.use("/api/expenses", expenseRouter);
app.use((_, res) => {
  res.status(404).json({ message: "Route not found" });
});

const PORT = 4000;
db.sync({ force: false })
  .then(() => {
    console.log("Database connected and synced");
    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
    });
  })
  .catch((error) => {
    console.error("Error connecting to the database:", error);
  });
