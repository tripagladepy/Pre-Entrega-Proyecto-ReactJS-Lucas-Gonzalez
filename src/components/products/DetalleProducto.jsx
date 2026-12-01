import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { doc, getDoc } from "firebase/firestore";

import { db } from "../../firebase/config";
import { useCarrito } from "../../context/useCarrito.js";

import styles from "./DetalleProducto.module.css";

const DetalleProducto = () => {
  const { id } = useParams();
  const { agregarProducto } = useCarrito();

  const [producto, setProducto] = useState(null);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const obtenerProducto = async () => {
      try {
        setCargando(true);
        setError(null);

        const referenciaProducto = doc(db, "productos", id);
        const documentoProducto = await getDoc(referenciaProducto);

        if (!documentoProducto.exists()) {
          throw new Error("No se encontró el producto");
        }

        setProducto({
          id: documentoProducto.id,
          ...documentoProducto.data(),
        });
      } catch (err) {
        console.error("Error al obtener el producto:", err);
        setError(err.message);
      } finally {
        setCargando(false);
      }
    };

    obtenerProducto();
  }, [id]);

  const manejarAgregar = () => {
    if (!producto || producto.stock <= 0) {
      return;
    }

    agregarProducto(producto);
    alert("¡Producto agregado al carrito!");
  };

  if (cargando) {
    return (
      <div className={styles.statusContainer}>
        Cargando detalle del producto...
      </div>
    );
  }

  if (error) {
    return (
      <div className={styles.statusContainer}>
        Error: {error}
      </div>
    );
  }

  if (!producto) {
    return (
      <div className={styles.statusContainer}>
        Producto no encontrado
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <Link to="/productos" className={styles.backLink}>
        ← Volver a productos
      </Link>

      <div className={styles.grid}>
        <div className={styles.imageWrapper}>
          <img
            src={producto.imagen}
            alt={producto.nombre}
            className={styles.image}
          />
        </div>

        <div className={styles.infoSection}>
          <h1 className={styles.title}>{producto.nombre}</h1>

          <p className={styles.price}>
            ARS ${Number(producto.precio).toLocaleString("es-AR")}
          </p>

          <p>Stock disponible: {producto.stock}</p>

          <button
            className={styles.buyButton}
            onClick={manejarAgregar}
            disabled={producto.stock <= 0}
          >
            {producto.stock > 0
              ? "Agregar al carrito"
              : "Sin stock"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default DetalleProducto;