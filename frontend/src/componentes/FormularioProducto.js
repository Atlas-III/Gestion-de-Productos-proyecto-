import { useState } from "react";

function FormularioProducto({ onproductoAgregado }) {
    const [nombre, setNombre] = useState("");
    const [descripcion, setDescripcion] = useState("");
    const [precio, setPrecio] = useState("");
    const [imagen, setImagen] = useState(null);
    const [preview, setPreview] = useState(null);

    // Manejo de archivo e imagen previa
    const handleImagenChange = (e) => {
        const file = e.target.files[0];
        setImagen(file);
        if (file) {
            setPreview(URL.createObjectURL(file));
        } else {
            setPreview(null);
        }
    };

    const enviarProducto = (e) => {
        e.preventDefault();

        if (!nombre || !descripcion || !precio) {
            alert("Todos los campos son obligatorios");
            return;
        }

        // Creamos un FormData para enviar texto + archivo
        const formData = new FormData();
        formData.append("nombre", nombre);
        formData.append("descripcion", descripcion);
        formData.append("precio", precio);
        if (imagen) {
            formData.append("imagen", imagen);
        }

        // Llamamos al padre (App.js)
        onproductoAgregado(formData);

        // Limpiar formulario
        setNombre("");
        setDescripcion("");
        setPrecio("");
        setImagen(null);
        setPreview(null);
    };

    return (
        <form onSubmit={enviarProducto} encType="multipart/form-data" className="form-producto">
            {/* Botón personalizado para subir archivo */}
            <label htmlFor="fileUpload" className="custom-file-upload">
                📁 Seleccionar imagen
            </label>
            <input
                id="fileUpload"
                type="file"
                accept="image/*"
                onChange={handleImagenChange}
            />

            {/* Vista previa de la imagen */}
            {preview && (
                <div className="preview-container">
                    <img src={preview} alt="Vista previa" />
                </div>
            )}

            <input
                type="text"
                placeholder="Nombre"
                value={nombre}
                onChange={(e) => setNombre(e.target.value)}
            />
            <input
                type="text"
                placeholder="Descripcion"
                value={descripcion}
                onChange={(e) => setDescripcion(e.target.value)}
            />
            <input
                type="number"
                placeholder="Precio"
                value={precio}
                onChange={(e) => setPrecio(e.target.value)}
            />

            <button type="submit" className="btn-submit">Agregar producto</button>
        </form>
    );
}

export default FormularioProducto;