const express = require("express");
const {
  createExpense,
  getAllExpenseByUserId,
  deleteExpenseById,
} = require("../controllers/expense-controller");
const router = express.Router();

router.post("/", createExpense);
router.get("/:userId", getAllExpenseByUserId);
router.delete("/:id", deleteExpenseById);

module.exports = router;
