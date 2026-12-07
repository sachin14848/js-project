const { sendErrorResponse, sendSuccessResponse } = require("../utils/response");
const db = require("../utils/db-connection");
const UserModel = require("../models/user-model");
const { comparePassword, getHash } = require("../utils/bcrypt");
const { generateToken } = require("../utils/jwt-token");

const createUser = async (req, res) => {
  try {
    const user = req.body;
    const existByEmail = await UserModel.findOne({
      where: { email: user.email },
    });
    if (existByEmail) {
      return sendErrorResponse(res, { message: "Email already exit" }, 409);
    }
    const hashPassword = await getHash(user.password);
    const newUser = await UserModel.create({ ...user, password: hashPassword });
    return sendSuccessResponse(res, { id: newUser.id }, "Signup successful!");
  } catch (error) {
    return sendErrorResponse(res, { message: error.message }, 500);
  }
};

const loginUser = async (req, res) => {
  try {
    const data = req.body;
    const user = await UserModel.findOne({ where: { email: data.email } });
    console.log(user);
    if (!user) {
      return sendErrorResponse(res, { message: "User not found" }, 404);
    }
    const isPasswordMatch = await comparePassword(data.password, user.password);
    if (!isPasswordMatch) {
      return sendErrorResponse(
        res,
        { message: "username and password not match" },
        400,
      );
    }
    const token = generateToken({ userId: user.id, name: user.name });
    sendSuccessResponse(res, { token }, "Login success");
  } catch (error) {
    return sendErrorResponse(res, error, 500);
  }
};

module.exports = {
  createUser,
  loginUser,
};
