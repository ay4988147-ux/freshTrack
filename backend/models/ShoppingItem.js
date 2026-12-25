
import mongoose from "mongoose";

const shoppingItemSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true
    },

    quantity: {
      type: Number,
      required: true,
      min: 1
    },

    unit: {
      type: String,
      required: true
    },

    purchased: {
      type: Boolean,
      default: false
    }
  },
  {
    timestamps: true
  }
);

const ShoppingItem = mongoose.model(
  "ShoppingItem",
  shoppingItemSchema
);

export default ShoppingItem;
