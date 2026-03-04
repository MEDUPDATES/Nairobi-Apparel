// src/db.js   ← very common & clean
import pg from "pg";
import dotenv from "dotenv";

dotenv.config();

const pool = new pg.Pool({
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT),
  database: process.env.DB_NAME,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  // Add these in production / larger apps
  max: 15,                    // adjust based on your traffic & DB limits
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 2000,
});

pool.on("error", (err) => {
  console.error("Idle client error in pg pool:", err);
  // optionally notify yourself (Sentry, log, etc.)
});

export default pool;