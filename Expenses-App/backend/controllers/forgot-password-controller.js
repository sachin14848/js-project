const { sendErrorResponse, sendSuccessResponse } = require("../utils/response");
const UserModel = require("../models/user-model");
const { getHash } = require("../utils/bcrypt");
const { sendEmail } = require("../services/mail-sender-service");
const ForgotModel = require("../models/ForgotPasswordRequests-model");
const db = require("../utils/db-connection");
const { randomUUID } = require("crypto");
const getHtmlTemplate = require("../utils/reset");

const forgetPassword = async (req, res) => {
  const transaction = await db.transaction();
  try {
    const email = req.body.email;
    const user = await UserModel.findOne({
      where: { email: email },
      transaction,
    });
    if (!user) {
      return sendErrorResponse(res, { message: "User not found!" }, 404);
    }
    const subject = "Reset Your password";
    const forget = await ForgotModel.create(
      { id: randomUUID(), UserId: user.id },
      { transaction },
    );
    const params = {
      params: {
        uuid: forget.id,
      },
    };
    const content = `<h1>Reset your new password for the change commit message <a href="http://localhost:4000/api/password/start/${forget.id}">Click it</a></h1>`;
    const message = await sendEmail(user.email, subject, content);
    transaction.commit();
    return sendSuccessResponse(res, {}, message);
  } catch (error) {
    transaction.rollback();
    return sendErrorResponse(res, { message: error.message });
  }
};

const activateLink = async (req, res) => {
  const transaction = await db.transaction();
  try {
    const id = req.params.id;
    const forgotRequest = await ForgotModel.findByPk(id, { transaction });
    if (!forgotRequest) {
      return sendErrorResponse(res, { message: "Invalid Request!" }, 400);
    }
    await ForgotModel.update(
      { isactive: true },
      { where: { id: forgotRequest.id }, transaction },
    );
    const content = getHtmlTemplate(forgotRequest.id);
    transaction.commit();
    return res.status(200).send(content);
  } catch (error) {
    transaction.rollback();
    return sendErrorResponse(res, {
      message: error?.message || "Invalid Request!",
    });
  }
};
const resetPassword = async (req, res) => {
  const transaction = await db.transaction();
  try {
    const id = req.params.id;
    console.log("Id : ", id)
    const password = req.body.password;
    const forgotRequest = await ForgotModel.findByPk(id, { transaction });
    const hash = await getHash(password);
    console.log(forgotRequest.UserId , forgotRequest)
    await UserModel.update(
      { password: hash },
      { where: { id: forgotRequest.UserId }, transaction },
    );
     await ForgotModel.update(
      { isactive: false },
      { where: { id: forgotRequest.id }, transaction },
    );
    transaction.commit();
    return sendSuccessResponse(res, {}, "password reset!");
  } catch (error) {
    transaction.rollback();
    return sendErrorResponse(res, {
      message: error?.message || "Invalid Request!",
    });
  }
};

module.exports = {
  forgetPassword,
  activateLink,
  resetPassword,
};
