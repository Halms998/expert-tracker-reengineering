import React, { createContext, useReducer } from 'react';
import AppReducer from './AppReducer';
import transactionService from '../services/transactionService';

const initialState = {
  transactions: [],
  error: null,
  loading: true
};

export const GlobalContext = createContext(initialState);

export const GlobalProvider = ({ children }) => {
  const [state, dispatch] = useReducer(AppReducer, initialState);

  async function getTransactions() {
    try {
      const transactions = await transactionService.getTransactions();

      dispatch({
        type: 'GET_TRANSACTIONS',
        payload: transactions
      });
    } catch (err) {
      dispatch({
        type: 'TRANSACTION_ERROR',
        payload: err.response?.data?.error || 'Unable to retrieve transactions'
      });
    }
  }

  async function deleteTransaction(id) {
    try {
      await transactionService.deleteTransaction(id);

      dispatch({
        type: 'DELETE_TRANSACTION',
        payload: id
      });
    } catch (err) {
      dispatch({
        type: 'TRANSACTION_ERROR',
        payload: err.response?.data?.error || 'Unable to delete transaction'
      });
    }
  }

  async function addTransaction(transaction) {
    try {
      const newTransaction = await transactionService.addTransaction(transaction);

      dispatch({
        type: 'ADD_TRANSACTION',
        payload: newTransaction
      });
    } catch (err) {
      dispatch({
        type: 'TRANSACTION_ERROR',
        payload: err.response?.data?.error || 'Unable to add transaction'
      });
    }
  }

  return (
    <GlobalContext.Provider
      value={{
        transactions: state.transactions,
        error: state.error,
        loading: state.loading,
        getTransactions,
        deleteTransaction,
        addTransaction
      }}
    >
      {children}
    </GlobalContext.Provider>
  );
};