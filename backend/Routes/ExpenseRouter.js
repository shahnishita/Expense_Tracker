const express = require('express');
const { 
    getAllTransactions, 
    addTransaction, 
    deleteTransaction,
    updateTransaction // <--- Ensure this is imported
} = require('../Controllers/ExpenseController');

const router = express.Router();

// Get All
router.get('/', getAllTransactions);

// Add One
router.post('/', addTransaction);

// Delete One
router.delete('/:expenseId', deleteTransaction);

// Update One (THIS WAS MISSING or BROKEN)
router.put('/:expenseId', updateTransaction);

module.exports = router;