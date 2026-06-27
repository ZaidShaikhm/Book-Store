// models/Book.js
const mongoose = require("mongoose");

const bookSchema = new mongoose.Schema(
  {
    _id:    { type: Number, required: true },
    title:  { type: String, required: true, trim: true },
    author: { type: String, required: true, trim: true },
    price:  { type: Number, required: true, min: 0 },
    stock:  { type: Number, required: true, min: 0, default: 0 },
  },
  { timestamps: true, _id: false, versionKey: false }
);

module.exports = mongoose.model("Book", bookSchema);
