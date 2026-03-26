import dotenv from "dotenv";
import app from "./app.js";
import pool from "./config/db.js";

dotenv.config();

const port = Number(process.env.PORT || 5000);

const startServer = async () => {
  try {
    await pool.query("SELECT NOW()");
    app.listen(port, () => {
      console.log(`CareerBridge API listening on port ${port}`);
    });
  } catch (error) {
    console.error("Failed to start server:", error.message);
    process.exit(1);
  }
};

startServer();
