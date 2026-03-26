import pg from "pg";
import dotenv from "dotenv";

dotenv.config();

const { Pool } = pg;

const ssl =
  process.env.DB_SSL === "true"
    ? {
        rejectUnauthorized: false
      }
    : undefined;

const pool = process.env.DATABASE_URL
  ? new Pool({
      connectionString: process.env.DATABASE_URL,
      ssl
    })
  : new Pool({
      host: process.env.DB_HOST,
      port: Number(process.env.DB_PORT || 5432),
      user: process.env.DB_USER,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_NAME,
      ssl
    });

export const query = (text, params = []) => pool.query(text, params);

export default pool;
