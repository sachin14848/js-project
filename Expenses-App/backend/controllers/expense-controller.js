const { sendErrorResponse, sendSuccessResponse } = require("../utils/response");
const ExpenseModel = require("../models/expense-model");
const UserModel = require("../models/user-model");

const createExpense = async (req, res) => {
  try {
    const { userId, amount, desc, category } = req.body;
    const user = await UserModel.findByPk(userId);
    if (!user) {
      return sendErrorResponse(res, { message: "User not found!" }, 404);
    }
    const expanse = await ExpenseModel.create({ amount, desc, amount, UserId: userId, category });
    return sendSuccessResponse(
      res,
      { id: expanse.id },
      "Expense Create Success!",
      201,
    );
  } catch (error) {
    return sendErrorResponse(res, {
      message: error.message || "Error Create Expense!",
    });
  }
};

const getAllExpenseByUserId = async (req, res) => {
  try {
    const userId = req.params.userId;
    console.log("user id", userId)
    const expenses = await ExpenseModel.findAll({ where: { UserId: Number(userId) } });
    return sendSuccessResponse(res, expenses);
  } catch (error) {
    sendErrorResponse(res, { message: error.message || "Error" });
  }
};

const deleteExpenseById = async (req, res) => {
     try {
    const id = req.params.id;
     await ExpenseModel.destroy({ where: { id: Number(id) } });
    return sendSuccessResponse(res, {}, "Expense Deleted!");
  } catch (error) {
    sendErrorResponse(res, { message: error.message || "Error" });
  }
}

module.exports = {
  createExpense,
  getAllExpenseByUserId,
  deleteExpenseById
};
