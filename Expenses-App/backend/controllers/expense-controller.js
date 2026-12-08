const { sendErrorResponse, sendSuccessResponse } = require("../utils/response");
const { Sequelize } = require("sequelize");
const ExpenseModel = require("../models/expense-model");
const UserModel = require("../models/user-model");

const createExpense = async (req, res) => {
  try {
    const userId = req.user.id;
    const { amount, desc, category } = req.body;
    const user = await UserModel.findByPk(userId, {
      attributes: ["id", "totalExpenses"],
    });
    if (!user) {
      return sendErrorResponse(res, { message: "User not found!" }, 404);
    }
    const expanse = await ExpenseModel.create({
      amount,
      desc,
      amount,
      UserId: userId,
      category,
    });
    const totalExpenses = user.totalExpenses + amount;
    UserModel.update({ totalExpenses }, { where: { id: user.id } });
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
    const userId = req.user.id;
    const expenses = await ExpenseModel.findAll({
      where: { UserId: Number(userId) },
    });
    return sendSuccessResponse(res, expenses);
  } catch (error) {
    sendErrorResponse(res, { message: error.message || "Error" });
  }
};

const deleteExpenseById = async (req, res) => {
  try {
    const id = req.params.id;
    const userParma = req.user;
    const expense = await ExpenseModel.findByPk(id, {
      attributes: ['amount']
    });
    const newExpense = userParma.totalExpenses - expense.amount;
    await UserModel.update(
      { totalExpenses: newExpense },
      { where: { id: userParma.id } },
    );
    await ExpenseModel.destroy({ where: { id: Number(id) } });
    return sendSuccessResponse(res, {}, "Expense Deleted!");
  } catch (error) {
    sendErrorResponse(res, { message: error.message || "Error" });
  }
};

const getLeaderBoard = async (req, res) => {
  try {
    const users = await UserModel.findAll({
      attributes: ["id", "name", "totalExpenses"],
      order: [[Sequelize.literal("totalExpenses"), "DESC"]],
      logging: console.log,
    });

    return sendSuccessResponse(res, users, "Leaderboard fetched successfully!");
  } catch (error) {
    console.error("Leaderboard error:", error);

    return sendErrorResponse(res, {
      message: error.message || "Error",
    });
  }
};

module.exports = {
  createExpense,
  getAllExpenseByUserId,
  deleteExpenseById,
  getLeaderBoard,
};
