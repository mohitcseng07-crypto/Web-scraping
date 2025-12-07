import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import asinRoutes from "./routes/asinRoutes.js";
import { sequelize } from "./db/connection.js";

dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/asin", asinRoutes);

const PORT = process.env.PORT || 4000;

async function start() {
  try {
    await sequelize.authenticate();
    await sequelize.sync();
    console.log("DB connected & synced");
    app.listen(PORT, () => console.log(`Server running on ${PORT}`));
  } catch (err) {
    console.error("Failed to start:", err);
    process.exit(1);
  }
}
start();
