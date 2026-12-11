const express = require("express");
const cors = require("cors");
const morgan = require("morgan");
const db = require("./utils/db-connection");
const signupRouter = require("./routes/signup-routers");
const loginRouter = require("./routes/login-router");
const expenseRouter = require("./routes/expense-router");
const paymentRouter = require("./routes/payment-router");
const aiRouter = require("./routes/ai-router");
const userRouter = require("./routes/user-router");
const forgetRouter = require('./routes/forget-router');
require("./models/index-1");

const app = express();
app.use(express.json());
app.use(cors());
app.use(morgan());

app.use("/api/sign-up", signupRouter);
app.use("/api/login", loginRouter);
app.use("/api/expense", expenseRouter);
app.use("/api/payment", paymentRouter);
// app.use("/api", (req, res, next) => next());
app.use("/api/user", userRouter);
app.use("/api/ask", aiRouter);
app.use("/api/password", forgetRouter);

db.sync({ force: false, alter: false })
  .then(() => {
    app.listen(4000, () => {
      console.log("Server is running on http://localhost:4000");
    });
  })
  .catch((err) => {
    console.log("Error connecting database ", err);
  });
