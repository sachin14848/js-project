const db = require("../utils/db-connection");
const { sendErrorResponse, sendSuccessResponse } = require("../utils/response");

const checkByEmail = (res, email, nextCallback) => {
  const existEmailQuery =
    "SELECT EXISTS(SELECT 1 FROM students WHERE email = ?) AS emailExists";
  db.execute(existEmailQuery, [email], (err, result) => {
    console.log("Check : ", result);
    if (err) {
      return sendErrorResponse(res, { message: err.message });
    }
    if (result[0].emailExists === 1) {
      return sendErrorResponse(res, { message: "conflict", statusCode: 409 });
    }

    nextCallback?.();
  });
};

const insertUser = (res, name, email, age) => {
  const insertQuery =
    "INSERT INTO students (name, email, age) VALUES (?, ?, ?)";
  db.execute(insertQuery, [name, email, age], (err, result) => {
    if (err) {
      sendErrorResponse(res, { message: err.message });
    }
    return sendSuccessResponse(res);
  });
};
const updateUser = (res, name, email, age, id) => {
  const updateQuery =
    "UPDATE students SET name = ?, email = ?, age = ? WHERE id = ?";
  db.execute(updateQuery, [name, email, age, id], (err, result) => {
    if (err) {
      sendErrorResponse(res, { message: err.message });
    }
    return sendSuccessResponse(res);
  });
};
const getAllUsers = (res) => {
  const insertQuery = "SELECT * FROM students";
  db.execute(insertQuery, (err, result) => {
    if (err) {
      return sendErrorResponse(res, { message: err.message });
    }
    return sendSuccessResponse(res, result);
  });
};

const getUserById = (res, id) => {
  const selectQuery = "SELECT * FROM students WHERE id = ?";
  db.execute(selectQuery, [id], (err, result) => {
    if (err) {
      return sendErrorResponse(res, { message: err.message });
    }
    return sendSuccessResponse(res, result);
  });
};
const deleteStudentById = (res, id) => {
  const selectQuery = "DELETE FROM students WHERE id = ?";
  db.execute(selectQuery, [id], (err, result) => {
    if (err) {
      return sendErrorResponse(res, { message: err.message });
    }
    return sendSuccessResponse(res, result);
  });
};

module.exports = {
  checkByEmail,
  insertUser,
  getAllUsers,
  getUserById,
  deleteUserById: deleteStudentById,
  updateUser,
};
