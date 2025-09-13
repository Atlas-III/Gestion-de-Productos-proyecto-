// Importamos mongoose para definir el esquema del producto
import mongoose from "mongoose";

const productoSchema = new mongoose.Schema({
    nombre: { type: String, required: true },
    descripcion: { type: String, required: true },
    precio: { type: Number, required: true },
    imagen: { type: String }, // nombre del archivo en /uploads
});

export default mongoose.model("producto", productoSchema);