import { Router } from "express";
import { pool } from "../db.js";

const router = Router();

// GET /api/products — lista todos los productos (con filtros opcionales)
router.get("/", async (req, res) => {
  try {
    const { category, condition, sellerType, search, minPrice, maxPrice, sortBy } = req.query;
    let query = "SELECT * FROM products WHERE 1=1";
    const params = [];

    if (category && category !== "all") {
      params.push(category);
      query += ` AND category = $${params.length}`;
    }
    if (condition) {
      params.push(condition);
      query += ` AND condition = $${params.length}`;
    }
    if (sellerType && sellerType !== "all") {
      params.push(sellerType);
      query += ` AND seller_type = $${params.length}`;
    }
    if (search) {
      params.push(`%${search}%`);
      query += ` AND (name ILIKE $${params.length} OR brand ILIKE $${params.length} OR description ILIKE $${params.length})`;
    }
    if (minPrice) {
      params.push(minPrice);
      query += ` AND price >= $${params.length}`;
    }
    if (maxPrice) {
      params.push(maxPrice);
      query += ` AND price <= $${params.length}`;
    }

    const sortMap = {
      "price-asc": "price ASC",
      "price-desc": "price DESC",
      "rating": "rating DESC",
      "eco": "co2_saved DESC",
      "lifespan": "lifespan DESC",
    };
    query += ` ORDER BY ${sortMap[sortBy] || "created_at DESC"}`;

    const result = await pool.query(query, params);
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Error al obtener productos" });
  }
});

// GET /api/products/:id — un solo producto
router.get("/:id", async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM products WHERE id = $1", [req.params.id]);
    if (result.rows.length === 0) return res.status(404).json({ error: "Producto no encontrado" });
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: "Error al obtener el producto" });
  }
});

// POST /api/products — crear producto nuevo
router.post("/", async (req, res) => {
  try {
    const {
      category, condition, name, brand, model, price, originalPrice,
      seller, sellerType, stock, warranty, specs, tags, co2Saved,
      image, imageUrl, description, lifespan,
    } = req.body;

    if (!name || !price || !originalPrice) {
      return res.status(400).json({ error: "Nombre y precios son obligatorios" });
    }

    const result = await pool.query(
      `INSERT INTO products
        (category, condition, name, brand, model, price, original_price, seller,
         seller_type, stock, warranty, specs, tags, co2_saved, image, image_url, description, lifespan)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15,$16,$17,$18)
       RETURNING *`,
      [
        category, condition, name, brand || "Genérico", model || "—",
        price, originalPrice, seller || "Mi Tienda", sellerType || "tecnico",
        stock || 1, warranty || "90 días", JSON.stringify(specs || {}),
        tags || [], co2Saved || 2.0, image || "⚡", imageUrl || null,
        description || "", lifespan || 90,
      ]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Error al crear el producto" });
  }
});

// DELETE /api/products/:id — eliminar producto
router.delete("/:id", async (req, res) => {
  try {
    const result = await pool.query("DELETE FROM products WHERE id = $1 RETURNING id", [req.params.id]);
    if (result.rows.length === 0) return res.status(404).json({ error: "Producto no encontrado" });
    res.json({ deleted: true });
  } catch (err) {
    res.status(500).json({ error: "Error al eliminar el producto" });
  }
});

export default router;
