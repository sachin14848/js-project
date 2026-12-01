const db = require("../utils/db-connection");
const { sendErrorResponse, sendSuccessResponse } = require("../utils/response");
const Student = require("../modules/students");

const checkByEmail = (res, email, nextCallback) => {
  // const existEmailQuery =
  //   "SELECT EXISTS(SELECT 1 FROM students WHERE email = ?) AS emailExists";
  // db.execute(existEmailQuery, [email], (err, result) => {
  //   console.log("Check : ", result);
  //   if (err) {
  //     return sendErrorResponse(res, { message: err.message });
  //   }
  //   if (result[0].emailExists === 1) {
  //     return sendErrorResponse(res, { message: "conflict", statusCode: 409 });
  //   }
  //   nextCallback?.();
  // });
};

const insertUser = async (res, name, email, age) => {
  try {
    const existingStudent = await Student.findOne({ where: { email } });
    if (existingStudent) {
      return sendErrorResponse(res, {
        message: "Email already exists",
        statusCode: 409,
      });
    }
    const newStudent = await Student.create({ name, email, age });
    return sendSuccessResponse(res, newStudent);
  } catch (error) {
    sendErrorResponse(res, { message: error.message });
  }
};
const updateUser = async (res, name, email, age, id) => {
  try {
    const student = await Student.findByPk(id);
    if (!student) {
      return sendErrorResponse(res, {
        message: "Student not found",
        statusCode: 404,
      });
    }
    await student.update({ name, email, age });
    return sendSuccessResponse(res, student);
  } catch (error) {
    sendErrorResponse(res, { message: error.message });
  }
};
const getAllUsers = async (res) => {
  try {
    const allStudents = await Student.findAll();
    return sendSuccessResponse(res, allStudents);
  } catch (error) {
     sendErrorResponse(res, { message: error.message });
  }
};

const getUserById = async (res, id) => {
  try {
    const student = await Student.findByPk(id);
    if (!student) {
      return sendErrorResponse(res, {
        message: "Student not found",
        statusCode: 404,
      });
    }
    return sendSuccessResponse(res, student);
  } catch (error) {
    sendErrorResponse(res, { message: error.message });
  }
};
const deleteStudentById = async (res, id) => {
  try{
    const deletedCount = await Student.destroy({ where: { id } });
    if (deletedCount === 0) {
      return sendErrorResponse(res, {
        message: "Student not found",
        statusCode: 404,
      });
    }
    return sendSuccessResponse(res, { message: "Student deleted successfully" });
  } catch (error) {
    sendErrorResponse(res, { message: error.message });
  }
};

module.exports = {
  checkByEmail,
  insertUser,
  getAllUsers,
  getUserById,
  deleteUserById: deleteStudentById,
  updateUser,
};
