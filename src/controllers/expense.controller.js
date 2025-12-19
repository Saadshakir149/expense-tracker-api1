const Expense = require("../models/Expense");

exports.createExpense = async (req, res) => {
  const expense = await Expense.create({ ...req.body, user: req.user.id });
  res.json(expense);
};

exports.getExpenses = async (req, res) => {
  const expenses = await Expense.find({ user: req.user.id });
  res.json(expenses);
};

exports.getSummary = async (req, res) => {
  const expenses = await Expense.find({ user: req.user.id });
  const summary = { income: 0, expense: 0 };
  expenses.forEach(e => e.type === "income" ? summary.income += e.amount : summary.expense += e.amount);
  res.json(summary);
};