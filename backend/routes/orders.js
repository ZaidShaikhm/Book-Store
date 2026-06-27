// routes/orders.js
const router = require("express").Router();
const Order  = require("../models/Order");
const Book   = require("../models/Book");

// GET all orders (with customer & book info via $lookup)
router.get("/", async (_req, res) => {
  try {
    const orders = await Order.aggregate([
      { $lookup: { from: "customers", localField: "customer_id", foreignField: "_id", as: "customer" } },
      { $lookup: { from: "books",     localField: "book_id",     foreignField: "_id", as: "book"     } },
      { $unwind: { path: "$customer", preserveNullAndEmptyArrays: true } },
      { $unwind: { path: "$book",     preserveNullAndEmptyArrays: true } },
      { $sort: { _id: -1 } },
    ]);
    res.json(orders);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET single order
router.get("/:id", async (req, res) => {
  try {
    const order = await Order.findById(Number(req.params.id));
    if (!order) return res.status(404).json({ error: "Order not found" });
    res.json(order);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST place new order
router.post("/", async (req, res) => {
  try {
    const { customer_id, book_id, quantity } = req.body;
    if (!customer_id || !book_id || !quantity)
      return res.status(400).json({ error: "customer_id, book_id, quantity required" });

    // Check stock
    const book = await Book.findById(book_id);
    if (!book)        return res.status(404).json({ error: "Book not found" });
    if (book.stock < quantity)
      return res.status(400).json({ error: `Insufficient stock. Available: ${book.stock}` });

    // Auto-generate next _id
    const last  = await Order.findOne().sort({ _id: -1 });
    const newId = last ? last._id + 1 : 1001;

    const total_amount = book.price * quantity;
    const order = await Order.create({ _id: newId, customer_id, book_id, quantity, total_amount });

    // Deduct stock
    await Book.findByIdAndUpdate(book_id, { $inc: { stock: -quantity } });

    res.status(201).json(order);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// PATCH update order status
router.patch("/:id/status", async (req, res) => {
  try {
    const { status } = req.body;
    const order = await Order.findByIdAndUpdate(
      Number(req.params.id),
      { status },
      { new: true, runValidators: true }
    );
    if (!order) return res.status(404).json({ error: "Order not found" });
    res.json(order);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// DELETE order (restores stock)
router.delete("/:id", async (req, res) => {
  try {
    const order = await Order.findByIdAndDelete(Number(req.params.id));
    if (!order) return res.status(404).json({ error: "Order not found" });

    // Restore stock
    await Book.findByIdAndUpdate(order.book_id, { $inc: { stock: order.quantity } });

    res.json({ message: "Order deleted", deletedId: order._id });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
