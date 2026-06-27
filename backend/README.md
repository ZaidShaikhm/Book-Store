# 📚 Online Book Store Management System
### Node.js + Express + MongoDB Atlas + Vanilla JavaScript

---

## Overview

This repository contains a small online book store app with:
- `backend/` — Express API server and MongoDB models
- `frontend/` — static dashboard UI served by the backend
- MongoDB connection via Atlas or local MongoDB

The backend serves the frontend, seeds sample data, and exposes REST endpoints for books, customers, orders, and stats.

---

## Prerequisites

- Node.js 18 or later
- npm (bundled with Node.js)
- MongoDB Atlas account, or local MongoDB if you want to run without Atlas

---

## 1. Setup MongoDB Atlas

### 1.1 Create a cluster
1. Go to https://cloud.mongodb.com and sign in.
2. Create a free **M0** cluster.
3. Wait until the cluster is ready.

### 1.2 Create a database user
1. Open **Database Access** → **Add New Database User**.
2. Choose **Password** authentication.
3. Set a username such as `bookstoreAdmin`.
4. Set a strong password and save it.
5. Grant **Read and write to any database**.

### 1.3 Allow your IP address
1. Open **Network Access**.
2. Add your IP address, or use `0.0.0.0/0` for development.

### 1.4 Copy your connection string
1. Open **Database** → **Connect**.
2. Select **Connect your application**.
3. Choose **Node.js**.
4. Copy the connection string and update it like this:

```env
MONGODB_URI=mongodb+srv://bookstoreAdmin:yourpassword@cluster0.xxxxx.mongodb.net/BookStoreDB?retryWrites=true&w=majority
PORT=5000
NODE_ENV=development
```

---

## 2. Configure the Backend

1. Open `backend/.env`.
2. Set your MongoDB URI.
3. If you want to use a local MongoDB server instead, use:

```env
MONGODB_URI=mongodb://127.0.0.1:27017/BookStoreDB
PORT=5000
NODE_ENV=development
```

---

## 3. Install Dependencies

Open a terminal and run:

```bash
cd D:\zaid\bookstore\backend
npm install
```

This installs:
- `express`
- `mongoose`
- `cors`
- `dotenv`
- `nodemon` (dev dependency)

---

## 4. Run the App

### Start the server

```bash
npm start
```

### Development mode

```bash
npm run dev
```

### Open the app

Visit:

```text
http://localhost:5000
```

### Expected backend output

```text
✅  Connected to MongoDB Atlas — BookStoreDB
📚  Books seeded
👥  Customers seeded
🛒  Orders seeded
🚀  Server running at http://localhost:5000
```

---

## 5. Project Structure

```
bookstore/
├── backend/
│   ├── models/
│   │   ├── Book.js
│   │   ├── Customer.js
│   │   └── Order.js
│   ├── routes/
│   │   ├── books.js
│   │   ├── customers.js
│   │   ├── orders.js
│   │   └── stats.js
│   ├── server.js
│   ├── package.json
│   └── .env
└── frontend/
    └── index.html
```

---

## 6. API Endpoints

Base URL: `http://localhost:5000/api`

### Books
- `GET /books` — list all books
- `GET /books/:id` — get a book
- `POST /books` — add a book
- `PUT /books/:id` — update a book
- `DELETE /books/:id` — delete a book
- `GET /books/search/:query` — search books

### Customers
- `GET /customers` — list all customers
- `GET /customers/:id` — get a customer
- `POST /customers` — add a customer
- `PUT /customers/:id` — update a customer
- `DELETE /customers/:id` — delete a customer

### Orders
- `GET /orders` — list all orders
- `POST /orders` — create an order
- `PATCH /orders/:id/status` — update order status
- `DELETE /orders/:id` — delete an order

### Stats
- `GET /stats` — dashboard summary

### Health
- `GET /health` — server and DB health check

---

## 7. Quick API Tests

```bash
curl http://localhost:5000/api/books

curl -X POST http://localhost:5000/api/books \
  -H "Content-Type: application/json" \
  -d '{"_id":109,"title":"Node.js Design Patterns","author":"Mario Casciaro","price":699,"stock":10}'

curl -X PUT http://localhost:5000/api/books/109 \
  -H "Content-Type: application/json" \
  -d '{"stock":8}'

curl -X DELETE http://localhost:5000/api/books/109

curl -X POST http://localhost:5000/api/orders \
  -H "Content-Type: application/json" \
  -d '{"customer_id":1,"book_id":101,"quantity":2}'
```

---

## 8. Troubleshooting

- `Could not read package.json` → make sure you are in `backend/`
- `querySrv ECONNREFUSED` → Atlas DNS/network blocked or IP not whitelisted
- `MongoServerError: bad auth` → incorrect username/password
- `ECONNREFUSED` local DB → local MongoDB service is not running
- `MONGODB_URI is undefined` → `.env` missing or not loaded

---

## Notes

- The backend serves the frontend folder.
- Data is seeded automatically when collections are empty.
- Keep `.env` private and do not commit it to version control.
