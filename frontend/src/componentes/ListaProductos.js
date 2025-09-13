function ListaProductos({ Arepas, onEliminar }) {
    if (Arepas.length === 0) return <p>No hay productos registrados</p>;

    return (
        <ul>
            {Arepas.map((arepa) => (
                <li key={arepa._id} style={{ marginBottom: "20px" }}>
                    {/* 📸 Si el producto tiene imagen, la mostramos */}
                    {arepa.imagen && (
                        <p><img
                            className="imagen-producto"
                            src={`http://localhost:4000/uploads/${arepa.imagen}`}
                            alt={arepa.titulo}
                            width="250"
                            style={{ display: "block", marginBottom: "10px", textAlign: "center" }}
                        /></p>
                    )}

                    <strong><h2>{arepa.nombre}</h2></strong>  {arepa.descripcion} <p> Precio: ${arepa.precio} </p>
                    
                    <p><button 
                        onClick={() => onEliminar(arepa._id)} 
                        style={{ marginLeft: "10px" }}>
                        Eliminar
                    </button></p>
                </li>
            ))}
        </ul>
    );
}

export default ListaProductos;