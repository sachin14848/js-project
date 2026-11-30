const db = require("../utils/db-connection");
const { sendErrorResponse, sendSuccessResponse } = require("../utils/response");

const createUser = async (req, res) => {
  const { name, email } = req.body;
  // Here you would typically call a service to handle the user creation logic
  const insertQuery = "INSERT INTO users (name, email) VALUE (?, ?)";
  db.execute(insertQuery, [name, email], (err, result) => {
    if (err) {
      console.error("Insertion failed:", err);

      return sendErrorResponse(res, {
        message: err.message,
        statusCode: 500,
      });
    }
    console.log("value has been inserted!");
    return sendSuccessResponse(res);
  });
};

const updateUser = (req, res) => {
  const userId = req.params.userId;
  const { name, email } = req.body;
  const insertQuery = "UPDATE users SET name = ?, email = ? where id = ?";
  db.execute(insertQuery, [name, email, userId], (err, result) => {
    if (err) {
      console.error("Insertion failed:", err);

      return sendErrorResponse(res, {
        message: err.message,
        statusCode: 500,
      });
    }
    console.log("value has been inserted!");
    return sendSuccessResponse(res);
  });
};

const deleteUser = (req, res) => {
  const userId = req.params.userId;
  const getUserQuery = "DELETE FROM users WHERE id = ?";
  db.execute(getUserQuery, [userId], (err, result) => {
    if (err) {
      console.error("Insertion failed:", err);

      return sendErrorResponse(res, {
        message: err.message,
        statusCode: 500,
      });
    }
    console.log("Users :", result);
    return sendSuccessResponse(res, result);
  });
};

const getAllUsers = (_, res) => {
  const getQuery = "SELECT id, name, email from users";
  db.execute(getQuery, (err, result) => {
    if (err) {
      console.error("Insertion failed:", err);

      return sendErrorResponse(res, {
        message: err.message,
        statusCode: 500,
      });
    }
   
    console.log("Users :", result);
    return sendSuccessResponse(res, result);
  });
};

const getUserByUserId = (req, res) => {
  const userId = req.params.userId;
  const getUserQuery = "SELECT * FROM users WHERE id = ?";
  db.execute(getUserQuery, [userId], (err, result) => {
    if (err) {
      console.error("Insertion failed:", err);

      return sendErrorResponse(res, {
        message: err.message,
        statusCode: 500,
      });
    }
     if(result.length === 0){
        return sendErrorResponse(res, {
        message: 'User not found',
        statusCode: 404,
      });
    }
    console.log("Users :", result);
    return sendSuccessResponse(res, result);
  });
};

module.exports = {
  createUser,
  updateUser,
  deleteUser,
  getAllUsers,
  getUserByUserId,
};
