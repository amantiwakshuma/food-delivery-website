import express from "express";
import cors from "cors";
import path from "path";
import fs from "fs";
import { fileURLToPath } from "url";
import { createServer as createViteServer } from "vite";
import 'dotenv/config';

import { connectDB } from "./backend/config/db.js";
import foodRouter from "./backend/routes/foodRoute.js";
import userRouter from "./backend/routes/userRoute.js";
import cartRouter from "./backend/routes/cartRoute.js";
import orderRouter from "./backend/routes/orderRoute.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  // DB Connection
  await connectDB();

  // Middleware
  app.use(express.json());
  app.use(cors());

  // Static uploads
  const uploadsPath = path.join(__dirname, "backend", "uploads");
  if (!fs.existsSync(uploadsPath)) {
    fs.mkdirSync(uploadsPath, { recursive: true });
  }
  app.use("/images", express.static(uploadsPath));

  // API Routes
  app.use("/api/food", foodRouter);
  app.use("/api/user", userRouter);
  app.use("/api/cart", cartRouter);
  app.use("/api/order", orderRouter);

  // Vite Dev Server or Production Static Files
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      root: path.join(__dirname, "frontend"),
      server: {
        middlewareMode: true,
        host: "0.0.0.0",
        port: 3000
      },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(__dirname, "frontend", "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Food Delivery app running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
