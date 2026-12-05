const { sendErrorResponse, sendSuccessResponse } = require("../utils/response");
const db = require("../utils/db-connection");
const UserModel = require("../models/user-model");

const createUser = async (req, res) => {
  try {
    const user = req.body;
    const existByEmail = await UserModel.findOne({
      where: { email: user.email },
    });
    if (existByEmail) {
      return sendErrorResponse(res, { message: "Email already exit" }, 400);
    }
    const newUser = await UserModel.create(user);
    return sendSuccessResponse(res, { id: newUser.id }, "Signup successful!");
  } catch (error) {
    return sendErrorResponse(res, { message: error.message }, 500);
  }
};

module.exports = {
  createUser,
};
