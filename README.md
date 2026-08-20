# 🍔 Food Delivery Full-Stack Web Application

A full-stack Food Delivery application featuring menu browsing, dynamic category filters, search, cart management, checkout with discount coupons, order tracking with real-time status steps, dark/light mode, smooth animations, and a dedicated Admin Portal.

---

## 🚀 How to Run in VS Code

### Prerequisites
- [Node.js](https://nodejs.org/) (Version 18+ recommended)
- VS Code (or your preferred IDE)

---

### Step 1: Extract and Open in VS Code
1. Export/Download the project as a **ZIP** from Google AI Studio (top-right menu > Export to ZIP).
2. Unzip the downloaded file to a folder on your computer.
3. Open VS Code, click **File > Open Folder...**, and select the unzipped project directory.

---

### Step 2: Install Dependencies
Open a terminal in VS Code (`Terminal > New Terminal` or press `Ctrl + ~` / `Cmd + ~`):

```bash
npm install
```

---

### Step 3: (Optional) Set Up Environment Variables
Create a `.env` file in the root directory if you want to connect your live MongoDB or Stripe:

```env
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret_key
STRIPE_SECRET_KEY=your_stripe_secret_key
```

> **Note:** Even without a MongoDB URI, the application has built-in graceful in-memory storage pre-populated with all 32 dishes, categories, and images so it will run immediately out of the box!

---

### Step 4: Start the Application
In your VS Code terminal, run:

```bash
npm run dev
```

Then open your browser and go to:
👉 **[http://localhost:3000](http://localhost:3000)**

---

## ✨ Features Included

- 🌓 **Dark & Light Mode**: Seamless theme switcher with persistent local storage.
- 🔍 **Live Search & Category Filter**: Search any dish in real-time or filter by Salad, Rolls, Deserts, Sandwich, Cake, Pasta, Noodles, Pure Veg.
- 🛒 **Interactive Cart & Coupons**: Add/remove items with quantity stepper, free delivery progress bar, and discount codes (try `TASTY20` for 20% off).
- 📦 **Live Order Tracking**: Visual progress tracker (Confirmed ➔ Cooking ➔ Out for Delivery ➔ Delivered) with filter tabs and refresh button.
- 🛡️ **Admin Portal** (`/admin`): Add dishes with image upload previews, view searchable product tables, delete items, and update customer order statuses.
- 🎨 **Modern Aesthetics**: Built with high contrast typography, animated micro-interactions, responsive mobile drawers, and `lucide-react` iconography.

---

## 📁 Project Structure

```
├── backend/
│   ├── config/          # MongoDB configuration & graceful fallback data
│   ├── controllers/     # Food, Cart, User, Order controllers
│   ├── middleware/      # Auth & JWT verification
│   ├── models/          # Mongoose database models
│   ├── routes/          # Express API endpoints
│   └── uploads/         # Static uploaded food images
├── frontend/
│   ├── src/
│   │   ├── admin/       # Admin Dashboard components & pages
│   │   ├── assets/      # Icons, graphics, fallback food assets
│   │   ├── components/  # Navbar, Header, ExploreMenu, FoodDisplay, etc.
│   │   ├── context/     # StoreContext (cart, theme, favorites, auth)
│   │   ├── pages/       # Home, Cart, PlaceOrder, MyOrders, Verify
│   │   ├── App.jsx      # Root routing & layout
│   │   └── index.css    # Global CSS variables, fonts, animations, dark mode
│   ├── index.html
│   └── vite.config.js
├── server.js            # Unified backend server + Vite dev middleware
├── package.json         # Unified dependencies & scripts
└── README.md            # Setup guide
```
