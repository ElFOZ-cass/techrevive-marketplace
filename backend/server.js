import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { initDb } from "./db.js";
import productsRouter from "./routes/products.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 4000;

// Middlewares
app.use(cors()); // permite que el frontend (otro dominio) llame a esta API
app.use(express.json({ limit: "5mb" })); // 5mb por si suben imágenes en base64

// Rutas
app.use("/api/products", productsRouter);

app.get("/", (req, res) => {
  res.json({ status: "EcoCircuit API funcionando ✅" });
});

// Inicializa la base de datos y luego levanta el servidor
initDb()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`🚀 Servidor backend corriendo en http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error("❌ Error conectando a la base de datos:", err);
  });
