import { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";
import FormularioProducto from "./componentes/FormularioProducto";
import ListaProductos from "./componentes/ListaProductos";

function App() {
  const [arepas, setArepas] = useState([]);

  // useEffect se ejecuta al cargar la aplicación
  useEffect(() => {
    axios
      .get("http://localhost:4000/api/arepas")
      .then((res) => setArepas(res.data))
      .catch((err) => console.error("Error cargando arepas:", err));
  }, []);

  // Función para agregar un prodcuto → llama al backend
  const agregarProducto = (formData) => {
  axios.post("http://localhost:4000/api/arepas", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  })
  .then(res => setArepas([res.data, ...arepas]))
  .catch(err => console.error("❌ Error agregando producto:", err));
};


  // Función para eliminar un producto
  const eliminarProducto = (id) => {
    axios
      .delete(`http://localhost:4000/api/arepas/${id}`)
      .then(() => setArepas(arepas.filter((l) => l._id !== id)))
      .catch((err) => console.error("Error eliminando producto:", err));
  };

  return (
    <div>
      <img 
        src='Delicias.png' 
        alt="Logo" 
        className="logo"
      />
      <h1>Las Delicias de Ariana</h1>
      <FormularioProducto onproductoAgregado={agregarProducto}/>
      <ListaProductos Arepas={arepas} onEliminar={eliminarProducto}/>
    </div>
  );
}

export default App;
