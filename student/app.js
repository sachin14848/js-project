const express = require('express');
require('./utils/db-connection');
const studentRouters = require('./routes/student-routers')

const app = express();
app.use(express.json());

app.use('/students', studentRouters)



app.listen(4000, ()=> {
    console.log("server is running on http://localhost:4000")
})