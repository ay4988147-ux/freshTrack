import mongoose from "mongoose";

const grocerySchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true
    },

    quantity: {
      type: Number,
      required: true,
      min: 0
    },

    unit: {
      type: String,
      required: true
    },

    category: {
      type: String,
      required: true
    },

    expiryDate: {
      type: Date,
      required: true
    }
  },
  {
    timestamps: true
  }
);

const Grocery = mongoose.model("Grocery", grocerySchema);

export default Grocery;