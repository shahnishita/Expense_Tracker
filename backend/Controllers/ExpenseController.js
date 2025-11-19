const UserModel = require("../Models/User");

const addTransaction = async (req, res) => {
    const { _id } = req.user;
    try {
        const userData = await UserModel.findByIdAndUpdate(
            _id,
            { $push: { expenses: req.body } },
            { new: true }
        );
        res.status(200).json({
            message: "Expense added successfully",
            success: true,
            data: userData?.expenses
        });
    } catch (err) {
        return res.status(500).json({
            message: "Something went wrong",
            error: err,
            success: false
        });
    }
}

const getAllTransactions = async (req, res) => {
    const { _id } = req.user;
    try {
        const userData = await UserModel.findById(_id).select('expenses');
        res.status(200).json({
            message: "Fetched Expenses successfully",
            success: true,
            data: userData?.expenses
        });
    } catch (err) {
        return res.status(500).json({
            message: "Something went wrong",
            error: err,
            success: false
        });
    }
}

const deleteTransaction = async (req, res) => {
    const { _id } = req.user;
    const expenseId = req.params.expenseId;
    try {
        const userData = await UserModel.findByIdAndUpdate(
            _id,
            { $pull: { expenses: { _id: expenseId } } },
            { new: true }
        );
        res.status(200).json({
            message: "Expense Deleted successfully",
            success: true,
            data: userData?.expenses
        });
    } catch (err) {
        return res.status(500).json({
            message: "Something went wrong",
            error: err,
            success: false
        });
    }
}

// --- THIS IS THE NEW UPDATE FUNCTION ---
const updateTransaction = async (req, res) => {
    try {
        const userId = req.user._id;
        const { expenseId } = req.params; 
        const { text, amount } = req.body;

        // 1. Find the User who has this specific expense ID in their list
        // 2. Use the $ operator to update ONLY that specific expense
        const updatedUser = await UserModel.findOneAndUpdate(
            { "expenses._id": expenseId }, 
            { 
                $set: { 
                    "expenses.$.text": text,   
                    "expenses.$.amount": amount 
                } 
            },
            { new: true } 
        );

        if (!updatedUser) {
            return res.status(404).json({ message: "Transaction not found" });
        }

        res.status(200).json({ 
            message: "Transaction Updated Successfully", 
            success: true,
            data: updatedUser.expenses 
        });
    } catch (err) {
        console.log(err);
        res.status(500).json({ 
            message: "Internal Server Error", 
            success: false, 
            error: err 
        });
    }
}

module.exports = {
    addTransaction,
    getAllTransactions,
    deleteTransaction,
    updateTransaction // <--- CRITICAL: Ensure this is exported
}