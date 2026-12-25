
import ShoppingItem from "../models/ShoppingItem.js";

// 1. Add Shopping Item
export const addShoppingItem = async (req, res) => {
    try {
        const { name, quantity, unit } = req.body;

        const shoppingItem = await ShoppingItem.create({
            name,
            quantity,
            unit
        });

        res.status(201).json({
            success: true,
            message: "Shopping item added successfully",
            data: shoppingItem
        });

    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message
        });
    }
};


// 2. Get All Shopping Items
export const getShoppingItems = async (req, res) => {
    try {
        const items = await ShoppingItem.find().sort({
            createdAt: -1
        });

        res.status(200).json({
            success: true,
            count: items.length,
            data: items
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// 3. Update Shopping Item
export const updateShoppingItem = async (req, res) => {
    try {
        const item = await ShoppingItem.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        if (!item) {
            return res.status(404).json({
                success: false,
                message: "Shopping item not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Shopping item updated successfully",
            data: item
        });

    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message
        });
    }
};


// 4. Delete Shopping Item
export const deleteShoppingItem = async (req, res) => {
    try {
        const item = await ShoppingItem.findByIdAndDelete(
            req.params.id
        );

        if (!item) {
            return res.status(404).json({
                success: false,
                message: "Shopping item not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Shopping item deleted successfully"
        });

    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message
        });
    }
};


// 5. Mark Item as Purchased / Pending
export const togglePurchased = async (req, res) => {
    try {
        const item = await ShoppingItem.findById(req.params.id);

        if (!item) {
            return res.status(404).json({
                success: false,
                message: "Shopping item not found"
            });
        }

        item.purchased = !item.purchased;

        await item.save();

        res.status(200).json({
            success: true,
            message: item.purchased
                ? "Item marked as purchased"
                : "Item marked as pending",
            data: item
        });

    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message
        });
    }
};
