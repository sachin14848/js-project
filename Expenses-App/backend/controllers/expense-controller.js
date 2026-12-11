const { sendErrorResponse, sendSuccessResponse } = require("../utils/response");
const ExpenseModel = require("../models/expense-model");
const UserModel = require("../models/user-model");
const Sequelize = require("../utils/db-connection");

const createExpense = async (req, res) => {
  try {
    const result = await Sequelize.transaction(async (t) => {
      const user = req.user;
      const { amount, desc, category, note } = req.body;
      const expanse = await ExpenseModel.create(
        {
          amount,
          desc,
          amount,
          UserId: user.id,
          category,
          note
        },
        { transaction: t },
      );
      const totalExpenses = Number(user.totalExpenses) + Number(amount);
      await UserModel.update(
        { totalExpenses },
        { where: { id: user.id }, transaction: t },
      );
      return { id: expanse.id };
    });
    return sendSuccessResponse(res, result, "Expense Create Success!", 201);
  } catch (error) {
    return sendErrorResponse(res, {
      message: error.message || "Error Create Expense!",
    });
  }
};

const getAllExpenseByUserId = async (req, res) => {
  try {
    const userId = req.user.id;
    const page = Math.max(1, parseInt(req.query.page, 10) || 1);
    const limit = Math.min(50, Math.max(1, parseInt(req.query.limit, 10) || 2));
    const offset = Number(limit) * (Number(page) - 1);
    const { count, rows: expenses } = await ExpenseModel.findAndCountAll({
      where: { UserId: Number(userId) },
      limit: Number(limit),
      offset,
    });
    const pagination = {
      currentPage: page,
      limit,
      hasMore: !!(count > limit),
      nextPage: page + 1,
      prevPage: Math.max(2, page) - 1,
      totalPages: count/limit
    };
    return sendSuccessResponse(res, { data: expenses, pagination });
  } catch (error) {
    sendErrorResponse(res, { message: error.message || "Error" });
  }
};

const deleteExpenseById = async (req, res) => {
  const transaction = await Sequelize.transaction();
  try {
    const id = req.params.id;
    const userParma = req.user;
    const expense = await ExpenseModel.findByPk(id, {
      attributes: ["amount"],
    });
    const newExpense = userParma.totalExpenses - expense.amount;
    await UserModel.update(
      { totalExpenses: newExpense },
      { where: { id: userParma.id }, transaction },
    );
    await ExpenseModel.destroy({ where: { id: Number(id) }, transaction });
    transaction.commit();
    return sendSuccessResponse(res, {}, "Expense Deleted!");
  } catch (error) {
    transaction.rollback();
    return sendErrorResponse(res, { message: error.message || "Error" });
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
