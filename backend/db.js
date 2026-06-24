import pg from "pg";
import dotenv from "dotenv";

dotenv.config();

const { Pool } = pg;

// DATABASE_URL viene de Railway/Render automáticamente al crear el servicio de Postgres.
// En local, usa tu propia URL de Postgres en el archivo .env
export const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: process.env.DATABASE_URL?.includes("railway") || process.env.NODE_ENV === "production"
    ? { rejectUnauthorized: false }
    : false,
});

// Crea la tabla de productos si no existe (se ejecuta al iniciar el servidor)
export async function initDb() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS products (
      id SERIAL PRIMARY KEY,
      category TEXT NOT NULL,
      condition TEXT NOT NULL,
      name TEXT NOT NULL,
      brand TEXT,
      model TEXT,
      price NUMERIC NOT NULL,
      original_price NUMERIC NOT NULL,
      seller TEXT,
      seller_type TEXT,
      rating NUMERIC DEFAULT 5.0,
      reviews INTEGER DEFAULT 0,
      stock INTEGER DEFAULT 1,
      warranty TEXT,
      specs JSONB DEFAULT '{}',
      tags TEXT[] DEFAULT '{}',
      co2_saved NUMERIC DEFAULT 2.0,
      image TEXT,
      image_url TEXT,
      description TEXT,
      lifespan INTEGER DEFAULT 90,
      created_at TIMESTAMP DEFAULT NOW()
    );
  `);
  console.log("✅ Tabla 'products' lista");
}
