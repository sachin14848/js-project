const { sendErrorResponse, sendSuccessResponse } = require("../utils/response");
const db = require("../utils/db-connection");
const UserModel = require("../models/user-model");
const PaymentModel = require("../models/payment-model");
const { comparePassword, getHash } = require("../utils/bcrypt");
const { generateToken } = require("../utils/jwt-token");
const { sendEmail } = require("../services/mail-sender-service");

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
    return sendSuccessResponse(res, { token }, "Login success");
  } catch (error) {
    return sendErrorResponse(res, error, 500);
  }
};

const isPremiumFeature = async (req, res) => {
  try {
    const userId = req.user.id;
    const user = await UserModel.findByPk(userId, {
      include: {
        model: PaymentModel,
        where: {
          status: "Success",
        },
        required: false,
      },
    });
    const userData = user.toJSON();

    if (!user) {
      return sendErrorResponse(res, { message: "User not found!" }, 404);
    }
    return sendSuccessResponse(res, {
      isPremiumFeature: userData.Payments.length > 0 ? true : false,
    });
  } catch (error) {
    return sendErrorResponse(res, { message: error.message });
  }
};

const forgetPassword = async (req, res) => {
  try {
    const email = req.body.email;
    const user = await UserModel.findOne({ where: { email: email } });
    if (!user) {
      return sendErrorResponse(res, { message: "User not found!" }, 404);
    }
    const subject = "Reset Your password";
    const content =
      "<h1>Reset your new password for the change commit message</h1>";
    const message = await sendEmail(user.email, subject, content);
    return sendSuccessResponse(res, {}, message);
  } catch (error) {
    return sendErrorResponse(res, { message: error.message });
  }
};

module.exports = {
  createUser,
  loginUser,
  isPremiumFeature,
  forgetPassword,
};
