import express from "express";
import multer from "multer";
import path from "path";
import Producto from "../models/producto.js";

const router = express.Router();

// Configuración de multer → carpeta "uploads/"
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, "uploads/");
    },
    filename: (req, file, cb) => {
        cb(null, Date.now() + path.extname(file.originalname)); // ej: 16941123.jpg
    }
});

const upload = multer({ storage });

// Obtener todos los productos
router.get("/", async (req, res) => {
    try {
        const productos = await Producto.find();
        res.json(productos);
    } catch (error) {
        res.status(500).json({ error: "Error obteniendo productos" });
    }
});

// Agregar un producto con imagen
router.post("/", upload.single("imagen"), async (req, res) => {
    const { nombre, descripcion, precio } = req.body;

    console.log("📥 Datos recibidos:", req.body);
    console.log("📸 Archivo recibido:", req.file);

    if (!nombre || !descripcion || !precio) {
        return res.status(400).json({ error: "Todos los campos son requeridos" });
    } try {
        const nuevoProducto = new Producto({
            nombre,
            descripcion,
            precio,
            imagen: req.file ? req.file.filename : null,
        });

        await nuevoProducto.save();
        res.json(nuevoProducto);
    } catch (error) {
        res.status(500).json({ error: "Error guardando producto en la BD" });
    }
});

// Eliminar un producto
router.delete("/:id", async (req, res) => {
    try {
        await Producto.findByIdAndDelete(req.params.id);
        res.json({ mensaje: "producto eliminado correctamente" });
    } catch (error) {
        res.status(500).json({ error: "Error eliminando producto" });
    }
});

export default router;
