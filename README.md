# ☕ Cafe Inventory Manager

A full-stack CRUD app for managing small cafe stock levels using Node.js, Express, and MongoDB.

## Features
- ➕ **Create**: Add items like "Coffee Beans", "Milk", "Sugar" with category, quantity, unit, and minimum stock level
- 📦 **Read**: Visual card grid showing all items with stock status indicators (green/amber/red)
- ✅ **Restock**: Click "+ Restock" to increase quantity by a custom amount
- 📉 **Use**: Click "- Use" to decrease quantity (with stock-out protection)
- ✏️ **Update**: Edit item details
- 🗑️ **Delete**: Remove discontinued items
- 🔴 Low-stock & out-of-stock alerts with visual indicators

## Tech Stack
- **Backend**: Node.js + Express.js
- **Database**: MongoDB + Mongoose
- **Frontend**: Vanilla HTML/CSS/JS (served by Express)

## Setup & Run

### 1. Prerequisites
- Node.js (v16+)
- MongoDB running locally (default: `mongodb://localhost:27017`)

### 2. Install dependencies
```bash
cd cafe-inventory
npm install
```

### 3. Configure environment
Edit `.env` if needed:
```
PORT=4000
MONGODB_URI=mongodb://localhost:27017/cafe_inventory
```

### 4. Start the server
```bash
npm start          # production
npm run dev        # development with auto-reload (nodemon)
```

### 5. Open browser
```
http://localhost:4000
```

## API Endpoints

| Method | Route | Description |
|--------|-------|-------------|
| GET | `/api/inventory` | Get all items + stats |
| GET | `/api/inventory/:id` | Get single item |
| POST | `/api/inventory` | Add new item |
| PUT | `/api/inventory/:id` | Update item details |
| PATCH | `/api/inventory/:id/restock` | Increase quantity |
| PATCH | `/api/inventory/:id/use` | Decrease quantity |
| DELETE | `/api/inventory/:id` | Remove item |

## Item Categories
Beverage | Dairy | Dry Goods | Fresh Produce | Sweeteners | Equipment | Other

## Stock Status Logic
- 🟢 **In Stock**: quantity > minStock
- 🟡 **Low Stock**: 0 < quantity ≤ minStock
- 🔴 **Out of Stock**: quantity = 0
