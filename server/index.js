import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import doctorRoutes from "./src/routes/doctorRoutes.js";
import { connectDB } from "./src/config/db.js";
import authRoutes from "./src/routes/authRoutes.js";
dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());
app.use("/api", doctorRoutes, authRoutes);
// app.use("/api", authRoutes);
app.get("/", (req, res) => {
  res.send("Server is running");
});
app.listen(process.env.PORT, () => {
  console.log("Server running on 3001");
});
connectDB();