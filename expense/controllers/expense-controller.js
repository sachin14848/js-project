const db = require("../utils/db-connection");
const ExpenseModel = require("../models/expense-model");
const { sendErrorResponse, sendSuccessResponse } = require("../utils/response");

const createExpense = async (req, res) => {
  try {
    const { amount, description, category } = req.body;
    const newExpense = await ExpenseModel.create({
      amount,
      description,
      category,
    });
    return sendSuccessResponse(res, newExpense, 'Expense created successfully', 201);
  } catch (error) {
    return sendErrorResponse(res, { message: error.message });
  }
};

const updateExpense = async (req, res) => {
  try {
    const { amount, description, category } = req.body;
    const expenseId = req.params.id;
    const updatedExpense = await ExpenseModel.update(
      { amount, description, category },
      {
        where: {
          id: expenseId,
        },
      },
    );
    return sendSuccessResponse(res, updatedExpense, 'Expense updated successfully');
  } catch (error) {
    return sendErrorResponse(res, { message: error.message });
  }
};

const getAllExpenses = async (req, res) => {
    try {
        const expenses = await ExpenseModel.findAll();
        return sendSuccessResponse(res, expenses, 'Expenses retrieved successfully');
    } catch (error) {
        return sendErrorResponse(res, { message: error.message });
    }
};

const getExpenseById = async (req, res) => {
    try {
        const expenseId = req.params.id;
        const expense = await ExpenseModel.findByPk(expenseId);
        if (!expense) {
            return sendErrorResponse(res, { message: 'Expense not found' }, 404);
        }
        return sendSuccessResponse(res, expense, 'Expense retrieved successfully');
    } catch (error) {
        return sendErrorResponse(res, { message: error.message });
    }
}

const deleteExpense = async (req, res) => {
    try {
        const expenseId = req.params.id;
        const deletedExpense = await ExpenseModel.destroy({
            where: {
                id: expenseId
            }
        });
        if(!deletedExpense) {
            return sendErrorResponse(res, { message: 'Expense not found' }, 404);
        }
        return sendSuccessResponse(res, null, 'Expense deleted successfully');
    } catch (error) {
        return sendErrorResponse(res, { message: error.message });
    }
}



module.exports = {
  createExpense,
  updateExpense,
  getAllExpenses,
  getExpenseById,
  deleteExpense
};
