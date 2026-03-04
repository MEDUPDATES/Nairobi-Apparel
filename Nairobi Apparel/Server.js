import express from "express"
import cors from "cors"
import { Client } from "pg"

const app = express()
app.use(cors())
app.use(express.json())

const client = new Client({
  user: "postgres",
  host: "localhost",
  database: "nairobi_apparel",
  password: "Solomon",
  port: 8000,
})

client.connect()
  .then(() => console.log("Connected to PostgreSQL"))
  .catch(err => console.error("Connection error", err))

// Test route
app.get("/products", async (req, res) => {
  try {
    const result = await client.query("SELECT * FROM products")
    res.json(result.rows)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

app.listen(8000, () => {
  console.log("Server running on port 8000")
})