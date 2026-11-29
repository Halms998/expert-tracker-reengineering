
const express = require('express');
const router = express.Router();

const {
  getTransactions,
  addTransaction,
  deleteTransaction
} = require('../controllers/transactions');

const {
  validateTransaction,
  validateTransactionId
} = require('../middleware/validateTransaction');

router.route('/')
  .get(getTransactions)
  .post(validateTransaction, addTransaction);

router.route('/:id')
  .delete(validateTransactionId, deleteTransaction);

module.exports = router;
