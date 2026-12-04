
import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { doc, getDoc } from "firebase/firestore";

import { db } from "../../firebase/config";
import { useCarrito } from "../../context/useCarrito.js";

import styles from "./DetalleProducto.module.css";

const DetalleProducto = () => {
  const { id } = useParams();
  const { agregarProducto, carrito } = useCarrito();

  const [producto, setProducto] = useState(null);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);
  const [cantidad, setCantidad] = useState(1);
  const [mensaje, setMensaje] = useState("");

  useEffect(() => {
    const obtenerProducto = async () => {
      try {
        setCargando(true);
        setError(null);
        setMensaje("");
        setCantidad(1);

        const referenciaProducto = doc(db, "productos", id);
        const documentoProducto = await getDoc(referenciaProducto);

        if (!documentoProducto.exists()) {
          throw new Error("No se encontró el producto.");
        }

        setProducto({
          id: documentoProducto.id,
          ...documentoProducto.data(),
        });
      } catch (err) {
        console.error("Error al obtener producto:", err);
        setError("No se pudo cargar el producto. Intentá nuevamente.");
      } finally {
        setCargando(false);
      }
    };

    obtenerProducto();
  }, [id]);

  const cantidadEnCarrito =
    carrito?.find((item) => item.id === id)?.cantidad || 0;

  const stockDisponible = Number(producto?.stock || 0);
  const unidadesDisponibles = Math.max(
    0,
    stockDisponible - cantidadEnCarrito
  );

  const manejarCantidad = (valor) => {
    setMensaje("");
    setCantidad((cantidadActual) =>
      Math.min(
        unidadesDisponibles,
        Math.max(1, cantidadActual + valor)
      )
    );
  };

  const manejarAgregar = () => {
    if (!producto || cantidad > unidadesDisponibles || cantidad < 1) {
      return;
    }

    for (let i = 0; i < cantidad; i++) {
      agregarProducto(producto);
    }

    setMensaje(
      `${cantidad} ${
        cantidad === 1 ? "unidad agregada" : "unidades agregadas"
      } al carrito correctamente.`
    );

    setCantidad(1);
  };

  if (cargando) {
    return (
      <div className={styles.statusContainer}>
        <span className={styles.loadingIcon}>🍃</span>
        <p>Preparando tu selección...</p>
      </div>
    );
  }

  if (error || !producto) {
    return (
      <div className={styles.statusContainer}>
        <h2>¡Ups! No encontramos ese producto.</h2>
        <p>{error || "El producto ya no está disponible."}</p>
        <Link to="/productos" className={styles.backButton}>
          Volver al catálogo
        </Link>
      </div>
    );
  }

  const sinStock = unidadesDisponibles <= 0;

  return (
    <main className={styles.container}>
      <Link to="/productos" className={styles.backLink}>
        <span aria-hidden="true">←</span> Volver a productos
      </Link>

      <section className={styles.productCard}>
        <div className={styles.imageSection}>
          <span className={styles.imageLabel}>FRESCO Y SELECCIONADO</span>

          {producto.imagen ? (
            <img
              src={producto.imagen}
              alt={producto.nombre}
              className={styles.image}
            />
          ) : (
            <div className={styles.imagePlaceholder}>
              <span>🍊</span>
              <p>Imagen no disponible</p>
            </div>
          )}
        </div>

        <div className={styles.infoSection}>
          <span className={styles.categoryTag}>
            NUESTRA SELECCIÓN
          </span>

          <h1 className={styles.title}>{producto.nombre}</h1>

          <p className={styles.price}>
            ${Number(producto.precio).toLocaleString("es-AR")}
            <span> ARS</span>
          </p>

          <div className={styles.divider} />

          <div className={styles.stockInfo}>
            <span
              className={`${styles.stockDot} ${
                sinStock ? styles.stockDotEmpty : ""
              }`}
            />
            <span>
              {sinStock
                ? "Sin unidades disponibles"
                : `${unidadesDisponibles} unidades disponibles`}
            </span>
          </div>

          <p className={styles.description}>
            Un producto seleccionado para que disfrutes de lo mejor de
            nuestra frutería.
          </p>

          {!sinStock && (
            <div className={styles.quantitySection}>
              <label htmlFor="cantidad">Cantidad</label>

              <div className={styles.quantityControl}>
                <button
                  type="button"
                  onClick={() => manejarCantidad(-1)}
                  disabled={cantidad <= 1}
                  aria-label="Disminuir cantidad"
                >
                  −
                </button>

                <span id="cantidad" aria-live="polite">
                  {cantidad}
                </span>

                <button
                  type="button"
                  onClick={() => manejarCantidad(1)}
                  disabled={cantidad >= unidadesDisponibles}
                  aria-label="Aumentar cantidad"
                >
                  +
                </button>
              </div>
            </div>
          )}

          <div className={styles.purchaseTotal}>
            <span>Subtotal</span>
            <strong>
              $
              {(Number(producto.precio) * cantidad).toLocaleString("es-AR")}
            </strong>
          </div>

          <button
            type="button"
            className={styles.buyButton}
            onClick={manejarAgregar}
            disabled={sinStock}
          >
            {sinStock ? "Sin stock disponible" : "Agregar al carrito"}
            {!sinStock && <span aria-hidden="true"> →</span>}
          </button>

          {mensaje && (
            <p className={styles.successMessage} role="status">
              ✓ {mensaje}
              <Link to="/carrito"> Ver carrito</Link>
            </p>
          )}

          <p className={styles.purchaseNote}>
            🍃 Productos frescos, seleccionados con cuidado.
          </p>
        </div>
      </section>
    </main>
  );
};

export default DetalleProducto;
