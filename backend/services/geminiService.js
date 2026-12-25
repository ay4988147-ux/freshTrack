
import { GoogleGenAI } from "@google/genai";

export const generateRecipes = async (ingredients) => {
  console.log("STEP 1: Gemini function started");
  
  const apiKey = process.env.GEMINI_API_KEY;

  if (!apiKey) {
    throw new Error("Gemini API key is missing");
  }

  if (!Array.isArray(ingredients) || ingredients.length === 0) {
    throw new Error("No ingredients provided");
  }

  console.log("STEP 2: API key found");
  console.log("STEP 3: Ingredients:", ingredients);

  const ai = new GoogleGenAI({ apiKey });

  const prompt = `
    You are an expert cooking assistant.

    Available ingredients:
    ${ingredients.join(", ")}

    Suggest 3 recipes using these ingredients.

    For each recipe provide:
    1. Recipe name
    2. Required ingredients
    3. Cooking instructions
    4. Preparation time
    5. Difficulty level

    Mention additional ingredients separately.
    Use simple English.
  `;

  console.log("STEP 4: Sending request to Gemini");

  const response = await ai.interactions.create({
    model: "gemini-3.5-flash-lite",
    input: prompt
  });

  console.log("STEP 5: Gemini response received");

  return response.output_text;
};
