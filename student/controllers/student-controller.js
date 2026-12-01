const { checkByEmail, insertUser,getAllUsers, getUserById, deleteUserById, updateUser } = require("../services/student-services");
const createStudent = (req, res) => {
  const { name, email, age } = req.body;
  // return checkByEmail(res, email, () => insertUser(res, name, email, age));
  return insertUser(res, name, email, age);
};

const getStudents = (req, res) => {
  return getAllUsers(res);
};

const getStudentById = (req, res) => {
  const { id } = req.params;
  return getUserById(res, id);
};

const deleteStudentById = (req, res) => {
  const { id } = req.params;
  return deleteUserById(res, id);
};

const updateStudent = (req, res) => {
  const { id } = req.params;
  const { name, email, age } = req.body;
  return updateUser(res, name, email, age, id);
};

module.exports = {
  createStudent,
  getStudents,
  getStudentById,
  deleteStudentById,
  updateStudent
};
