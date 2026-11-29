
const Transaction = require('../models/Transaction');

const getAllTransactions = async () => {
  return Transaction.find().sort({ createdAt: -1 });
};

const createTransaction = async ({ text, amount }) => {
  return Transaction.create({ text, amount });
};

const deleteTransaction = async (id) => {
  const transaction = await Transaction.findByIdAndDelete(id);

  if (!transaction) {
    const error = new Error('No transaction found');
    error.statusCode = 404;
    throw error;
  }

  return transaction;
};

module.exports = {
  getAllTransactions,
  createTransaction,
  deleteTransaction
};
