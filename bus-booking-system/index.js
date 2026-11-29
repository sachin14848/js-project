const express = require("express");
const mysql = require("mysql2");
const {BookingRoutes, BusRoutes, PaymentRoutes, userRoutes} = require("./routes");
const {bookingCreateSchemaString, busSchemaString, paymentSchemaString, userCreateSchemaString} = require('./schemas')

const connection = mysql.createConnection({
    host: 'localhost',
    port: 3306,
    user: 'root',
    password: 'root123',
    database: 'testdb'
});

connection.connect((err)=> {
    if (err) {
        console.error('Error connecting to MySQL:', err);
        return;
    }
    console.log('Connected to MySQL database');
});

// Create database tables
const schemas = [
    bookingCreateSchemaString,
    busSchemaString,
    paymentSchemaString,
    userCreateSchemaString
];

schemas.forEach((schema) => {
    connection.query(schema, (err) => {
        if (err) {
            console.error("Table creation failed:", err);
            return;
        }

        console.log("Table created or already exists");
    });
});

const app = express();

app.use(express.json());

// app.get('/', (req, res) => {
//     res.send('<h1>Welcome to the Bus Booking System API!</h1>');
// });

app.use('/booking', BookingRoutes);
app.use('/bus', BusRoutes);
app.use('/user', userRoutes);
app.use('/payment', PaymentRoutes);

app.listen(4000, ()=> {
    console.log(`Server is running on http://localhost:4000`)
})