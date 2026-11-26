
import { useState, useEffect } from "react";
import { collection, getDocs } from "firebase/firestore";

import { db } from "../../firebase/config";
import ItemList from "./ItemList";
import estilos from "./ItemListContainer.module.css";

const ItemListContainer = () => {
  const [productos, setProductos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const obtenerProductos = async () => {
      try {
        const consulta = await getDocs(collection(db, "productos"));

        const listaProductos = consulta.docs.map((documento) => ({
          id: documento.id,
          ...documento.data(),
        }));

        setProductos(listaProductos);
      } catch (error) {
        console.error("Error al obtener productos:", error);
        setError("No se pudieron cargar los productos.");
      } finally {
        setCargando(false);
      }
    };

    obtenerProductos();
  }, []);

  if (cargando) {
    return (
      <div className={estilos.statusMessage}>
        Cargando productos...
      </div>
    );
  }

  if (error) {
    return (
      <div className={estilos.statusMessage}>
        Error: {error}
      </div>
    );
  }

  return (
    <section className={estilos.container}>
      <h1>Productos</h1>
      <ItemList productos={productos} />
    </section>
  );
};

export default ItemListContainer;
