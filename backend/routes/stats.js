// routes/stats.js  —  Dashboard summary statistics
const router   = require("express").Router();
const Book     = require("../models/Book");
const Customer = require("../models/Customer");
const Order    = require("../models/Order");

router.get("/", async (_req, res) => {
  try {
    const [totalBooks, totalCustomers, totalOrders, revenueAgg, lowStock, recentOrders] =
      await Promise.all([
        Book.countDocuments(),
        Customer.countDocuments(),
        Order.countDocuments(),
        Order.aggregate([{ $group: { _id: null, total: { $sum: "$total_amount" } } }]),
        Book.find({ stock: { $lte: 5 } }).sort({ stock: 1 }).limit(5),
        Order.aggregate([
          { $sort: { _id: -1 } },
          { $limit: 6 },
          { $lookup: { from: "customers", localField: "customer_id", foreignField: "_id", as: "customer" } },
          { $lookup: { from: "books",     localField: "book_id",     foreignField: "_id", as: "book"     } },
          { $unwind: { path: "$customer", preserveNullAndEmptyArrays: true } },
          { $unwind: { path: "$book",     preserveNullAndEmptyArrays: true } },
        ]),
      ]);

    res.json({
      totalBooks,
      totalCustomers,
      totalOrders,
      totalRevenue: revenueAgg[0]?.total || 0,
      lowStock,
      recentOrders,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
