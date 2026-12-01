const mysql = require("mysql2");

const connection = mysql.createConnection({
  host: "localhost",
  port: 3306,
  user: "root",
  password: "root123",
  database: "testdb",
});

connection.connect((err) => {
  if (err) {
    console.error("Error Connection Database MYSQL :", err);
  }
//   const studentCreateTableQuery = `CREATE TABLE students(
//         id INT AUTO_INCREMENT PRIMARY KEY, 
//         name VARCHAR(75) NOT NULL, 
//         email VARCHAR(100) UNIQUE, 
//         age INT
//   )`;
//   connection.execute(studentCreateTableQuery);
  console.log("Connection has been created!");
});


module.exports = connection;