const db = require("../utils/db-connection");
const userModel = require("../models/user-model");
const { sendErrorResponse, sendSuccessResponse } = require("../utils/response");

const createUser = async (req, res) => {
  // Here you would typically call a service to handle the user creation logic
  try {
    const existingUser = await userModel.findOne({ where: { email: req.body.email } });
    if (existingUser) {
      return sendErrorResponse(res, { message: "Email already exists", statusCode: 409 });
    }
    const { name, email, age } = req.body;
    const newUser = await userModel.create({ name, email, age });
    return sendSuccessResponse(res, newUser);
  } catch (error) {
    return sendErrorResponse(res, { message: error.message });
  }
};

const updateUser = async (req, res) => {
  const userId = req.params.userId;
  try {
    const { name, email } = req.body;
    const user = await userModel.findByPk(userId);
    if (!user) {
      return sendErrorResponse(res, { message: "User not found", statusCode: 404 });
    }
    const existingUser = await userModel.findOne({ where: { email } });
    if (existingUser && existingUser.id !== userId) {
      return sendErrorResponse(res, { message: "Email already exists", statusCode: 409 });
    }
    const updatedUser = await userModel.update({ name, email }, { where: { id: userId } });
    if (updatedUser[0] === 0) {
      return sendErrorResponse(res, { message: "User not found", statusCode: 404 });
    }
    return sendSuccessResponse(res, { message: "User updated successfully" });
  } catch (error) {
    return sendErrorResponse(res, { message: error.message });
  }
};

const deleteUser = async (req, res) => {
  const userId = req.params.userId;
  try {
    await userModel.delete({ id: userId });
    return sendSuccessResponse(res, { message: "User deleted successfully" });
  } catch (error) {
    return sendErrorResponse(res, { message: error.message });
  }
};

const getAllUsers = async (_, res) => {
  try {
    const users = await userModel.findAll();
    return sendSuccessResponse(res, users);
  } catch (error) {
    return sendErrorResponse(res, { message: error.message });
  }
};

const getUserByUserId = async (req, res) => {
  const userId = req.params.userId;
  try {
    const user = await userModel.findByPk(userId);
    if (!user) {
      return sendErrorResponse(res, { message: "User not found", statusCode: 404 });
    }
    return sendSuccessResponse(res, user);
  } catch (error) {
    return sendErrorResponse(res, { message: error.message });
  }
};

module.exports = {
  createUser,
  updateUser,
  deleteUser,
  getAllUsers,
  getUserByUserId,
};
