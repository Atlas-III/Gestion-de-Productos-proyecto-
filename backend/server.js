import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import productosRoutes from "./routes/productos.js";

const app = express();
const PORT = 4000;

// Middleware
app.use(cors());
app.use(express.json());
app.use("/uploads", express.static("uploads")); // servir imágenes

// Conexión a MongoDB
mongoose.connect("mongodb://localhost:27017/productos", {
    useNewUrlParser: true,
    useUnifiedTopology: true,
})
.then(() => console.log("✅ Conectado a MongoDB"))
.catch(err => console.error("❌ Error conectando a MongoDB:", err));

// Rutas
app.use("/api/arepas", productosRoutes);

app.listen(PORT, () => {
    console.log(`🚀 Servidor escuchando en http://localhost:${PORT}`);
});
