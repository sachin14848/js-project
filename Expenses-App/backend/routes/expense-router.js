const express = require("express");
const {
  createExpense,
  getAllExpenseByUserId,
  deleteExpenseById,
} = require("../controllers/expense-controller");
const authentication = require("../middleware/authentication");
const router = express.Router();

router.use(authentication);

router.post("/", createExpense);
router.get("/", getAllExpenseByUserId);
router.delete("/:id", deleteExpenseById);

module.exports = router;
