
const transactionService = require('../services/transactionService');
const asyncHandler = require('../utils/asyncHandler');

// GET /api/v1/transactions
exports.getTransactions = asyncHandler(async (req, res) => {
  const transactions = await transactionService.getAllTransactions();

  res.status(200).json({
    success: true,
    count: transactions.length,
    data: transactions
  });
});

// POST /api/v1/transactions
exports.addTransaction = asyncHandler(async (req, res) => {
  const transaction = await transactionService.createTransaction(
    req.validatedTransaction
  );

  res.status(201).json({
    success: true,
    data: transaction
  });
});

// DELETE /api/v1/transactions/:id
exports.deleteTransaction = asyncHandler(async (req, res) => {
  await transactionService.deleteTransaction(req.params.id);

  res.status(200).json({
    success: true,
    data: {}
  });
});
