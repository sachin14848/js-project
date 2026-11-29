const bookingCreateSchemaString = 'CREATE TABLE bookings (id INT AUTO_INCREMENT PRIMARY KEY, name VARCHAR(100) NOT NULL, email VARCHAR(100) NOT NULL)';


const busSchemaString =
  "CREATE TABLE buses (id INT AUTO_INCREMENT PRIMARY KEY, busNumber VARCHAR(15) NOT NULL, totalSeats INT NOT NULL, availableSeats INT NOT NULL)";

const paymentSchemaString = `CREATE TABLE payments (
    id INT AUTO_INCREMENT PRIMARY KEY,
    amountPaid INT NOT NULL,
    paymentStatus VARCHAR(20) NOT NULL
)`;

const userCreateSchemaString = 'CREATE TABLE users (id INT AUTO_INCREMENT PRIMARY KEY, name VARCHAR(255) NOT NULL, email VARCHAR(255) NOT NULL UNIQUE, created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP)';

module.exports = {
    bookingCreateSchemaString,
    busSchemaString,
    paymentSchemaString,
    userCreateSchemaString
}