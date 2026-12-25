import Grocery from "../models/Grocery.js";

// Add a new grocery
export const addGrocery = async (req, res) => {
    try {
        const grocery = await Grocery.create(req.body);

        res.status(201).json({
            success: true,
            message: "Grocery added successfully",
            data: grocery
        });

    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message
        });
    }
};

// Get all groceries
export const getGroceries = async (req, res) => {
    try {
        const groceries = await Grocery.find();

        res.status(200).json({
            success: true,
            count: groceries.length,
            data: groceries
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Update grocery
export const updateGrocery = async (req, res) => {
    try {
        const grocery = await Grocery.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        if (!grocery) {
            return res.status(404).json({
                success: false,
                message: "Grocery not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Grocery updated successfully",
            data: grocery
        });

    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message
        });
    }
};

// Delete grocery
export const deleteGrocery = async (req, res) => {
    try {
        const grocery = await Grocery.findByIdAndDelete(
            req.params.id
        );

        if (!grocery) {
            return res.status(404).json({
                success: false,
                message: "Grocery not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Grocery deleted successfully"
        });

    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message
        });
    }
};