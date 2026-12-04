const express = require('express');
const router = express.Router();
const {createExpense, deleteExpense, getAllExpenses, getExpenseById, updateExpense} = require('../controllers/expense-controller');

router.post('/', createExpense);
router.put('/:id', updateExpense);
router.get('/', getAllExpenses);
router.get('/:id', getExpenseById);
router.delete('/:id', deleteExpense);

module.exports = router;