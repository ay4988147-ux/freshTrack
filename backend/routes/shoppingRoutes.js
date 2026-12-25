
import express from "express";

import {
    addShoppingItem,
    getShoppingItems,
    updateShoppingItem,
    deleteShoppingItem,
    togglePurchased
} from "../controllers/shoppingController.js";

const router = express.Router();

// Add shopping item
router.post("/", addShoppingItem);

// Get all shopping items
router.get("/", getShoppingItems);

// Update shopping item
router.put("/:id", updateShoppingItem);

// Delete shopping item
router.delete("/:id", deleteShoppingItem);

// Mark as purchased or pending
router.patch("/:id/toggle", togglePurchased);

export default router;
