const { sendErrorResponse, sendSuccessResponse } = require("../utils/response");
const { Sequelize } = require("sequelize");
const ExpenseModel = require("../models/expense-model");
const UserModel = require("../models/user-model");

const createExpense = async (req, res) => {
  try {
    const userId = req.user.id;
    const { amount, desc, category } = req.body;
    const user = await UserModel.findByPk(userId);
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
    await ExpenseModel.destroy({ where: { id: Number(id) } });
    return sendSuccessResponse(res, {}, "Expense Deleted!");
  } catch (error) {
    sendErrorResponse(res, { message: error.message || "Error" });
  }
};

const getLeaderBoard = async (req, res) => {
  try {
    const users = await UserModel.findAll({
      attributes: [
        "id",
        "name",
        [
          Sequelize.fn(
            "COALESCE",
            Sequelize.fn("SUM", Sequelize.col("expenses.amount")),
            0,
          ),
          "total_amount",
        ],
      ],
      include: [
        {
          model: ExpenseModel,
          as: "expenses",
          attributes: [],
          required: false,
        },
      ],
      group: ["UserModel.id", "UserModel.name"],
      order: [[Sequelize.literal("total_amount"), "DESC"]],
    });
    return sendSuccessResponse(res, users, "Expense Deleted!");
  } catch (error) {
    sendErrorResponse(res, { message: error.message || "Error" });
  }
};

module.exports = {
  createExpense,
  getAllExpenseByUserId,
  deleteExpenseById,
  getLeaderBoard,
};
