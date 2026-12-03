const express = require("express");
const db = require("./utils/db-connection");
const studentRouters = require("./routes/student-routers");
const courseRouters = require("./routes/course-routers");

const app = express();
app.use(express.json());
const StudentModule = require("./modules");

app.use("/students", studentRouters);
app.use("/courses", courseRouters);

app.use("/*split", (req, res) => {
  res.status(404).json({ message: "Route not found" });
});

db.sync({ force: false })
  .then(() => {
    app.listen(4000, () => {
      console.log("server is running on http://localhost:4000");
    });
  })
  .catch((err) => {
    console.error("Error : ", err);
  });
