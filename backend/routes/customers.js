// routes/customers.js
const router   = require("express").Router();
const Customer = require("../models/Customer");

// GET all customers
router.get("/", async (_req, res) => {
  try {
    const customers = await Customer.find().sort({ _id: 1 });
    res.json(customers);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET single customer
router.get("/:id", async (req, res) => {
  try {
    const customer = await Customer.findById(Number(req.params.id));
    if (!customer) return res.status(404).json({ error: "Customer not found" });
    res.json(customer);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST create customer
router.post("/", async (req, res) => {
  try {
    const { _id, name, email, phone } = req.body;
    if (!_id || !name || !email || !phone)
      return res.status(400).json({ error: "All fields are required" });

    const exists = await Customer.findById(_id);
    if (exists) return res.status(409).json({ error: "Customer ID already exists" });

    const customer = await Customer.create({ _id, name, email, phone });
    res.status(201).json(customer);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// PUT update customer
router.put("/:id", async (req, res) => {
  try {
    const customer = await Customer.findByIdAndUpdate(
      Number(req.params.id),
      { $set: req.body },
      { new: true, runValidators: true }
    );
    if (!customer) return res.status(404).json({ error: "Customer not found" });
    res.json(customer);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// DELETE customer
router.delete("/:id", async (req, res) => {
  try {
    const customer = await Customer.findByIdAndDelete(Number(req.params.id));
    if (!customer) return res.status(404).json({ error: "Customer not found" });
    res.json({ message: "Customer deleted", deletedId: customer._id });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
