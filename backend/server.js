import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import groceryRoutes from "./routes/groceryRoutes.js";
import shoppingRoutes from "./routes/shoppingRoutes.js";   
import authRoutes from "./routes/authRoutes.js";
import recipeRoutes from "./routes/recipeRoutes.js";

// Load environment variables
dotenv.config();

// Connect to MongoDB
connectDB();



// Create Express application
const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Grocery routes
app.use("/api/groceries", groceryRoutes);
app.use("/api/shopping", shoppingRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/recipes", recipeRoutes);
// Test API
app.get("/", (req, res) => {
    res.send("FreshTrack Backend is Running!");
});

// Server port
const PORT = process.env.PORT || 5000;

// Start server
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});