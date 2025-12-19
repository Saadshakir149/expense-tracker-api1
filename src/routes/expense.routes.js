const express = require("express");
const router = express.Router();
const controller = require("../controllers/expense.controller");
const auth = require("../middlewares/auth.middleware");

router.post("/", auth, controller.createExpense);
router.get("/", auth, controller.getExpenses);
router.get("/summary", auth, controller.getSummary);

module.exports = router;