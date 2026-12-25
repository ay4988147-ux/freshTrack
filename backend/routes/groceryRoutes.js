import express from "express";
import { addGrocery ,getGroceries ,  updateGrocery ,deleteGrocery} from "../controllers/groceryController.js";

const router = express.Router();

// Add grocery route
router.post("/", addGrocery);

// Get all groceries route
router.get("/", getGroceries);

// Update grocery route
router.put("/:id", updateGrocery);

// Delete grocery route
router.delete("/:id", deleteGrocery);

export default router;