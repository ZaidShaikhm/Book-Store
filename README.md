# 📚 Online Book Store Management System
### Node.js + Express + MongoDB Atlas + Vanilla JS

---

## 🗂️ Project Structure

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
│   └── .env          ← YOU EDIT THIS
└── frontend/
    └── index.html
```

---

## ✅ Prerequisites

Install these before starting:

| Tool | Version | Download |
|------|---------|----------|
| Node.js | 18 or above | https://nodejs.org |
| npm | comes with Node | — |
| MongoDB Atlas account | Free | https://cloud.mongodb.com |

---

## 🌐 Step 1 — Set up MongoDB Atlas (Free Tier)

### 1.1 Create a free account
- Go to https://cloud.mongodb.com
- Click **"Try Free"** → sign up with Google or email

### 1.2 Create a free cluster
1. Click **"Build a Database"**
2. Choose **M0 Free** (512 MB, always free)
3. Select a cloud provider (AWS / Google Cloud) and region closest to you
4. Give your cluster a name (e.g. `BookStoreCluster`)
5. Click **"Create"**

### 1.3 Create a database user
1. Go to **Database Access** (left sidebar under Security)
2. Click **"Add New Database User"**
3. Choose **Password** authentication
4. Set username: `bookstoreAdmin`
5. Set a strong password — **save this, you'll need it!**
6. Under **Database User Privileges**, select **"Read and write to any database"**
7. Click **"Add User"**

### 1.4 Whitelist your IP address
1. Go to **Network Access** (left sidebar under Security)
2. Click **"Add IP Address"**
3. For development: click **"Allow Access from Anywhere"** → `0.0.0.0/0`
   *(For production, add only your server's IP)*
4. Click **"Confirm"**

### 1.5 Get your connection string
1. Go to **Database** (left sidebar) → click **"Connect"** on your cluster
2. Click **"Drivers"**
3. Select **Driver: Node.js**, **Version: 5.5 or later**
4. Copy the connection string — it looks like:
   ```
   mongodb+srv://bookstoreAdmin:<password>@bookstorecluster.xxxxx.mongodb.net/?retryWrites=true&w=majority
   ```
5. Replace `<password>` with your actual password
6. Add the database name before the `?`:
   ```
   mongodb+srv://bookstoreAdmin:yourpassword@bookstorecluster.xxxxx.mongodb.net/BookStoreDB?retryWrites=true&w=majority
   ```

---

## ⚙️ Step 2 — Configure the Backend

### 2.1 Open the `.env` file
Open `bookstore/backend/.env` in any text editor (Notepad, VS Code, etc.)

Replace the placeholder with your actual Atlas URI:

```env
MONGODB_URI=mongodb+srv://bookstoreAdmin:yourpassword@bookstorecluster.xxxxx.mongodb.net/BookStoreDB?retryWrites=true&w=majority
PORT=5000
NODE_ENV=development
```

**Save the file.**

---

## 🚀 Step 3 — Install and Run

### 3.1 Open a terminal / command prompt
- **Windows**: Search for "cmd" or "PowerShell"
- **Mac/Linux**: Open "Terminal"

### 3.2 Navigate to the backend folder
```bash
cd path/to/bookstore/backend
```
Example on Windows:
```
cd C:\Users\YourName\Downloads\bookstore\backend
```

### 3.3 Install dependencies
```bash
npm install
```
This downloads: express, mongoose, cors, dotenv, nodemon

### 3.4 Start the server
```bash
npm start
```

You should see:
```
✅  Connected to MongoDB Atlas — BookStoreDB
📚  Books seeded
👥  Customers seeded
🛒  Orders seeded
🚀  Server running at http://localhost:5000
```

### 3.5 Open the app
Open your browser and go to:
```
http://localhost:5000
```

That's it! 🎉

---

## 🔄 Development Mode (auto-restart on file changes)

```bash
npm run dev
```

---

## 📡 REST API Endpoints

All endpoints are under `http://localhost:5000/api/`

### Books
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/books` | Get all books |
| GET | `/api/books/:id` | Get single book |
| POST | `/api/books` | Add a book |
| PUT | `/api/books/:id` | Update a book |
| DELETE | `/api/books/:id` | Delete a book |
| GET | `/api/books/search/:query` | Search books |

### Customers
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/customers` | Get all customers |
| GET | `/api/customers/:id` | Get single customer |
| POST | `/api/customers` | Add a customer |
| PUT | `/api/customers/:id` | Update a customer |
| DELETE | `/api/customers/:id` | Delete a customer |

### Orders
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/orders` | Get all orders (with customer & book info) |
| POST | `/api/orders` | Place a new order (auto-deducts stock) |
| PATCH | `/api/orders/:id/status` | Update order status |
| DELETE | `/api/orders/:id` | Delete order (restores stock) |

### Stats
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/stats` | Dashboard summary (counts, revenue, low stock, recent orders) |

### Health
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/health` | Check server & DB connection |

---

## 🧪 Test the API with curl

```bash
# Get all books
curl http://localhost:5000/api/books

# Add a book
curl -X POST http://localhost:5000/api/books \
  -H "Content-Type: application/json" \
  -d '{"_id":109,"title":"Node.js Design Patterns","author":"Mario Casciaro","price":699,"stock":10}'

# Update stock
curl -X PUT http://localhost:5000/api/books/109 \
  -H "Content-Type: application/json" \
  -d '{"stock":8}'

# Delete a book
curl -X DELETE http://localhost:5000/api/books/109

# Place an order
curl -X POST http://localhost:5000/api/orders \
  -H "Content-Type: application/json" \
  -d '{"customer_id":1,"book_id":101,"quantity":2}'
```

---

## 🔍 Verify Data in Atlas

1. Go to https://cloud.mongodb.com
2. Click your cluster → **"Browse Collections"**
3. Select database: **BookStoreDB**
4. You'll see collections: `books`, `customers`, `orders`

---

## ❗ Common Errors

| Error | Fix |
|-------|-----|
| `MongoServerError: bad auth` | Wrong password in MONGODB_URI |
| `connect ECONNREFUSED` | Wrong cluster address in URI |
| `MongoNetworkError` | IP not whitelisted in Atlas Network Access |
| `Port 5000 in use` | Change `PORT=5001` in `.env` |
| `Cannot find module 'express'` | Run `npm install` again in backend folder |

---

## 🌍 Deploy to Production (optional)

**Backend on Render.com (free):**
1. Push your code to GitHub
2. Go to https://render.com → New Web Service
3. Connect your repo, set root to `backend/`
4. Build command: `npm install`
5. Start command: `npm start`
6. Add environment variable: `MONGODB_URI=your_atlas_uri`

**Frontend on Netlify (free):**
1. Upload your `frontend/` folder
2. Update the `API` constant in `index.html` to your Render URL

---

## 🛠️ Tech Stack

- **Database**: MongoDB Atlas (cloud)
- **ODM**: Mongoose 8
- **Backend**: Node.js + Express 4
- **Frontend**: Vanilla HTML/CSS/JavaScript
- **Served by**: Express static file serving
