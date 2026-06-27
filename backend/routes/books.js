// routes/books.js
const router = require("express").Router();
const Book   = require("../models/Book");

// GET all books
router.get("/", async (_req, res) => {
  try {
    const books = await Book.find().sort({ _id: 1 });
    res.json(books);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET single book
router.get("/:id", async (req, res) => {
  try {
    const book = await Book.findById(Number(req.params.id));
    if (!book) return res.status(404).json({ error: "Book not found" });
    res.json(book);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST create book
router.post("/", async (req, res) => {
  try {
    const { _id, title, author, price, stock } = req.body;
    if (!_id || !title || !author || price == null || stock == null)
      return res.status(400).json({ error: "All fields are required" });

    const exists = await Book.findById(_id);
    if (exists) return res.status(409).json({ error: "Book ID already exists" });

    const book = await Book.create({ _id, title, author, price, stock });
    res.status(201).json(book);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// PUT update book
router.put("/:id", async (req, res) => {
  try {
    const book = await Book.findByIdAndUpdate(
      Number(req.params.id),
      { $set: req.body },
      { new: true, runValidators: true }
    );
    if (!book) return res.status(404).json({ error: "Book not found" });
    res.json(book);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// DELETE book
router.delete("/:id", async (req, res) => {
  try {
    const book = await Book.findByIdAndDelete(Number(req.params.id));
    if (!book) return res.status(404).json({ error: "Book not found" });
    res.json({ message: "Book deleted", deletedId: book._id });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET search books
router.get("/search/:query", async (req, res) => {
  try {
    const regex = new RegExp(req.params.query, "i");
    const books = await Book.find({
      $or: [{ title: regex }, { author: regex }],
    });
    res.json(books);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
