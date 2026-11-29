
import axios from 'axios';

const API_URL = '/api/v1/transactions';

// Fetch transactions and return the array, not the response object
const getTransactions = async () => {
  const response = await axios.get(API_URL);
  return response.data.data;
};

// Add a transaction
const addTransaction = async (transactionData) => {
  const response = await axios.post(API_URL, transactionData);
  return response.data.data;
};

// Delete a transaction
const deleteTransaction = async (id) => {
  const response = await axios.delete(`${API_URL}/${id}`);
  return response.data;
};

const transactionService = {
  getTransactions,
  addTransaction,
  deleteTransaction
};

export default transactionService;
