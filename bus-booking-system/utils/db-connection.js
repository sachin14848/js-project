const {Sequelize} = require("sequelize")


const sequelize = new Sequelize("testdb", "root", "root123", {
    host: "localhost",
    dialect: "mysql"
});

sequelize.authenticate()
    .then(() => {
        console.log("Connection has been established successfully.");
    })
    .catch((err) => {
        console.error("Unable to connect to the database:", err);
    });


module.exports = sequelize;

// const mysql = require('mysql2');

// const connection = mysql.createConnection({
//     host: 'localhost',
//     port: 3306,
//     user: 'root',
//     password: 'root123',
//     database: 'testdb'
// });

// connection.connect((err)=> {
//     if (err) {
//         console.error('Error connecting to MySQL:', err);
//         return;
//     }
//     console.log('Connected to MySQL database');
// });

// module.exports = connection;