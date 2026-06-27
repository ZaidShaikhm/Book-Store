// models/Order.js
const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema(
  {
    _id:          { type: Number, required: true },
    customer_id:  { type: Number, required: true, ref: "Customer" },
    book_id:      { type: Number, required: true, ref: "Book"     },
    quantity:     { type: Number, required: true, min: 1          },
    total_amount: { type: Number, required: true, min: 0          },
    status: {
      type:    String,
      enum:    ["pending", "processing", "shipped", "delivered", "cancelled"],
      default: "pending",
    },
  },
  { timestamps: true, _id: false, versionKey: false }
);

module.exports = mongoose.model("Order", orderSchema);
