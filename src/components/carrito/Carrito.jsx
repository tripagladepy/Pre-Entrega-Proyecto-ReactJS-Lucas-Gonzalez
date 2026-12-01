
import { Link } from "react-router-dom";
import { useCarrito } from "../../context/useCarrito.js";
import styles from "./Carrito.module.css";

const formatoPrecio = (precio) =>
  Number(precio).toLocaleString("es-AR");

const Carrito = () => {
  const {
    carrito,
    quitarProducto,
    incrementarCantidad,
    decrementarCantidad,
    vaciarCarrito,
    total,
  } = useCarrito();

  if (carrito.length === 0) {
    return (
      <section className={styles.container}>
        <h1 className={styles.title}>Mi carrito</h1>

        <div className={styles.emptyCart}>
          <span className={styles.emptyIcon}>🛒</span>

          <h2>Tu carrito está vacío</h2>

          <p>
            Todavía no agregaste productos.
            ¡Explorá nuestra frutería!
          </p>

          <Link to="/productos" className={styles.primaryButton}>
            Ir a productos
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className={styles.container}>
      <h1 className={styles.title}>Mi carrito</h1>

      <p className={styles.subtitle}>
        Tenés {carrito.length}{" "}
        {carrito.length === 1 ? "producto" : "productos"} en tu carrito.
      </p>

      <div className={styles.cartLayout}>
        <div className={styles.products}>
          {carrito.map((producto) => (
            <article key={producto.id} className={styles.product}>
              <img
                src={producto.imagen}
                alt={producto.nombre}
                className={styles.image}
              />

              <div className={styles.productInfo}>
                <div className={styles.productHeader}>
                  <h2>{producto.nombre}</h2>

                  <button
                    type="button"
                    className={styles.removeButton}
                    onClick={() => quitarProducto(producto.id)}
                    aria-label={`Quitar ${producto.nombre} del carrito`}
                  >
                    Quitar
                  </button>
                </div>

                <p className={styles.price}>
                  ARS ${formatoPrecio(producto.precio)}{" "}
                  <span>por unidad</span>
                </p>

                <div className={styles.productFooter}>
                  <div className={styles.quantity}>
                    <button
                      type="button"
                      onClick={() => decrementarCantidad(producto.id)}
                      aria-label={`Disminuir cantidad de ${producto.nombre}`}
                    >
                      −
                    </button>

                    <span>{producto.cantidad}</span>

                    <button
                      type="button"
                      onClick={() => incrementarCantidad(producto.id)}
                      aria-label={`Aumentar cantidad de ${producto.nombre}`}
                    >
                      +
                    </button>
                  </div>

                  <p className={styles.subtotal}>
                    ARS $
                    {formatoPrecio(
                      Number(producto.precio) * producto.cantidad
                    )}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>

        <aside className={styles.summary}>
          <h2>Resumen de compra</h2>

          <div className={styles.summaryRow}>
            <span>Productos</span>
            <span>{carrito.reduce(
              (cantidad, producto) => cantidad + producto.cantidad,
              0
            )}</span>
          </div>

          <div className={styles.summaryRow}>
            <span>Subtotal</span>
            <span>ARS ${formatoPrecio(total)}</span>
          </div>

          <div className={styles.totalRow}>
            <span>Total</span>
            <strong>ARS ${formatoPrecio(total)}</strong>
          </div>

          <button
            type="button"
            className={styles.clearButton}
            onClick={vaciarCarrito}
          >
            Vaciar carrito
          </button>

          <Link to="/productos" className={styles.continueButton}>
            Seguir comprando
          </Link>
        </aside>
      </div>
    </section>
  );
};

export default Carrito;
