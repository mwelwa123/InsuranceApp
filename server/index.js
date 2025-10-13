import cors from "cors";
import dotenv from "dotenv";
import express from "express";
import morgan from "morgan";

import { pool } from "./db.js";

// Route imports
import claimsRoutes from "./routes/claims.js";
import claimTypesRoutes from "./routes/claimTypesRoutes.js";
import clientsRoutes from "./routes/clients.js";
import policiesRoutes from "./routes/policies.js";

dotenv.config();

const app = express();

// ====== Middleware ======
app.use(cors());
app.use(express.json());
app.use(morgan("dev"));

// ====== Database Connection ======
const PORT = process.env.PORT || 5000;

pool.connect()
  .then(() => console.log("✅ Connected to SQL Server database!"))
  .catch(err => console.error("❌ DB Connection Error:", err));

// ====== Routes ======
app.use("/api/clients", clientsRoutes);
app.use("/api/policies", policiesRoutes);
app.use("/api/claims", claimsRoutes);
app.use("/api/claimTypes", claimTypesRoutes);

// ====== Root Routes ======
app.get("/", (req, res) => res.send("Insurance API is running..."));
app.get("/ping", (req, res) => res.json({ message: "pong" }));

// ====== Server Start ======
app.listen(PORT, () => console.log(`📌 Server running on port ${PORT}`));
