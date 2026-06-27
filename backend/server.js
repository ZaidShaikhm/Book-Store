// ============================================================
//  server.js  —  Online Book Store Management System
//  Backend: Node.js + Express + Mongoose → MongoDB Atlas
// ============================================================

require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const path = require("path");

const bookRoutes     = require("./routes/books");
const customerRoutes = require("./routes/customers");
const orderRoutes    = require("./routes/orders");
const statsRoutes    = require("./routes/stats");

const app  = express();
const PORT = process.env.PORT || 5000;

// ── Middleware ────────────────────────────────────────────────
app.use(cors());
app.use(express.json());

// Serve the frontend from /frontend folder
app.use(express.static(path.join(__dirname, "../frontend")));

// ── API Routes ────────────────────────────────────────────────
app.use("/api/books",     bookRoutes);
app.use("/api/customers", customerRoutes);
app.use("/api/orders",    orderRoutes);
app.use("/api/stats",     statsRoutes);

// Health check
app.get("/api/health", (_req, res) =>
  res.json({ status: "ok", db: mongoose.connection.readyState === 1 ? "connected" : "disconnected" })
);

// Catch-all → serve frontend
app.get("*", (_req, res) =>
  res.sendFile(path.join(__dirname, "../frontend/index.html"))
);

// ── MongoDB Atlas Connection ──────────────────────────────────
mongoose
  .connect(process.env.MONGODB_URI)
  .then(async () => {
    console.log("✅  Connected to MongoDB Atlas — BookStoreDB");
    await seedDatabase();          // seed sample data on first run
    app.listen(PORT, () =>
      console.log(`🚀  Server running at http://localhost:${PORT}`)
    );
  })
  .catch((err) => {
    console.error("❌  MongoDB connection failed:", err.message);
    process.exit(1);
  });

// ── Seed sample data (only if collections are empty) ─────────
async function seedDatabase() {
  const Book     = require("./models/Book");
  const Customer = require("./models/Customer");
  const Order    = require("./models/Order");

  const [bCount, cCount, oCount] = await Promise.all([
    Book.countDocuments(),
    Customer.countDocuments(),
    Order.countDocuments(),
  ]);

  if (bCount === 0) {
    await Book.insertMany([
      { _id: 101, title: "Java Programming",               author: "James Gosling",        price: 450, stock: 20 },
      { _id: 102, title: "Python Cookbook",                author: "David Beazley",         price: 550, stock: 8  },
      { _id: 103, title: "MongoDB: The Definitive Guide",  author: "Kristina Chodorow",     price: 620, stock: 3  },
      { _id: 104, title: "Clean Code",                     author: "Robert C. Martin",      price: 499, stock: 15 },
      { _id: 105, title: "Design Patterns",                author: "Gang of Four",          price: 780, stock: 0  },
      { _id: 106, title: "The Pragmatic Programmer",       author: "Andrew Hunt",           price: 530, stock: 12 },
      { _id: 107, title: "Introduction to Algorithms",     author: "Thomas Cormen",         price: 950, stock: 6  },
      { _id: 108, title: "Database Systems",               author: "Ramez Elmasri",         price: 680, stock: 9  },
    ]);
    console.log("📚  Books seeded");
  }

  if (cCount === 0) {
    await Customer.insertMany([
      { _id: 1, name: "Rahul Sharma",  email: "rahul@gmail.com",  phone: "9876543210" },
      { _id: 2, name: "Priya Patel",   email: "priya@gmail.com",  phone: "9123456789" },
      { _id: 3, name: "Amit Verma",    email: "amit@gmail.com",   phone: "9988776655" },
      { _id: 4, name: "Sneha Iyer",    email: "sneha@gmail.com",  phone: "8877665544" },
      { _id: 5, name: "Kiran Reddy",   email: "kiran@gmail.com",  phone: "7766554433" },
    ]);
    console.log("👥  Customers seeded");
  }

  if (oCount === 0) {
    await Order.insertMany([
      { _id: 1001, customer_id: 1, book_id: 101, quantity: 2, total_amount: 900,  status: "delivered"  },
      { _id: 1002, customer_id: 2, book_id: 104, quantity: 1, total_amount: 499,  status: "processing" },
      { _id: 1003, customer_id: 3, book_id: 102, quantity: 3, total_amount: 1650, status: "shipped"    },
      { _id: 1004, customer_id: 1, book_id: 106, quantity: 1, total_amount: 530,  status: "delivered"  },
      { _id: 1005, customer_id: 4, book_id: 107, quantity: 1, total_amount: 950,  status: "pending"    },
      { _id: 1006, customer_id: 5, book_id: 103, quantity: 2, total_amount: 1240, status: "processing" },
    ]);
    console.log("🛒  Orders seeded");
  }
}
