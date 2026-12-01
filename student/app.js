const express = require("express");
const db = require("./utils/db-connection");
const studentRouters = require("./routes/student-routers");

const app = express();
app.use(express.json());
const StudentModule = require('./modules/students')

app.use("/students", studentRouters);

db.sync({ force: true}).then(() => {
  app.listen(4000, () => {
    console.log("server is running on http://localhost:4000");
  });
}).catch(err => {
    console.error('Error : ', err)
});
