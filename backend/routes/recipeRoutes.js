import express from "express";

import {
  getRecipeSuggestions
} from "../controllers/recipeController.js";

const router = express.Router();

// Generate AI recipe suggestions
router.get("/", getRecipeSuggestions);

export default router;