
const validateTransaction = (req, res, next) => {
  const { text, amount } = req.body || {};

  if (typeof text !== 'string' || !text.trim()) {
    return res.status(400).json({
      success: false,
      error: 'Transaction description is required'
    });
  }

  if (amount === undefined || amount === null || amount === '') {
    return res.status(400).json({
      success: false,
      error: 'Transaction amount is required'
    });
  }

  const numericAmount = Number(amount);

  if (!Number.isFinite(numericAmount)) {
    return res.status(400).json({
      success: false,
      error: 'Transaction amount must be a valid number'
    });
  }

  req.validatedTransaction = {
    text: text.trim(),
    amount: numericAmount
  };

  next();
};

const validateTransactionId = (req, res, next) => {
  const mongoose = require('mongoose');

  if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
    return res.status(400).json({
      success: false,
      error: 'Invalid transaction ID'
    });
  }

  next();
};

module.exports = {
  validateTransaction,
  validateTransactionId
};
