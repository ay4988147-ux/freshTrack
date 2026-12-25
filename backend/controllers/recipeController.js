import Grocery from "../models/Grocery.js";
import { generateRecipes } from "../services/geminiService.js";

// Generate AI Recipe Suggestions
export const getRecipeSuggestions = async (req, res) => {
  try {
    // 1. Fetch all groceries from MongoDB
    const groceries = await Grocery.find();

    // 2. Check whether groceries exist
    if (!groceries.length) {
      return res.status(400).json({
        success: false,
        message: "Please add groceries before generating recipes"
      });
    }

    // 3. Extract grocery names
    const ingredients = groceries.map((item) => item.name);

    // 4. Generate recipes using Gemini AI
    const recipes = await generateRecipes(ingredients);

    // 5. Send response
    res.status(200).json({
      success: true,
      ingredients,
      recipes
    });

  } catch (error) {
    console.error("Recipe generation error:", error);

    res.status(500).json({
      success: false,
      message: error.message || "Failed to generate recipes"
    });
  }
};