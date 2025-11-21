import express from "express";
import cors from "cors";
import http from "http";
import dotenv from "dotenv";
import mongoose from "mongoose";
import { Server } from "socket.io";
import authRoutes from "./src/routes/authRoutes.js";
import deviceRoutes from "./src/routes/deviceRoutes.js";
import dataRoutes from "./src/routes/dataRoutes.js";
import { initSocket } from "./src/socket.js";

dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());

// Health check route
app.get("/", (req, res) => res.send("SmartCardio backend running ✅"));

// Main routes
app.use("/api/auth", authRoutes);
app.use("/api/device", deviceRoutes);
app.use("/api/data", dataRoutes);

const server = http.createServer(app);
initSocket(server);

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB connected"))
  .catch((err) => console.error("❌ MongoDB connection error:", err));

const PORT = process.env.PORT || 4000;
server.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
