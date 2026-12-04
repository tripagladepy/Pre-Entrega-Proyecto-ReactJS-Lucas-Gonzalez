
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

  const totalUnidades = carrito.reduce(
    (cantidad, producto) => cantidad + producto.cantidad,
    0
  );

  const manejarVaciar = () => {
    const confirmar = window.confirm(
      "¿Estás seguro de que querés vaciar todo el carrito?"
    );

    if (confirmar) {
      vaciarCarrito();
    }
  };

  if (carrito.length === 0) {
    return (
      <section className={styles.container}>
        <div className={styles.pageHeader}>
          <span className={styles.eyebrow}>TU SELECCIÓN</span>
          <h1 className={styles.title}>Mi carrito</h1>
        </div>

        <div className={styles.emptyCart}>
          <span className={styles.emptyIcon}>🛒</span>

          <h2>Tu carrito está vacío</h2>

          <p>
            Todavía no agregaste productos.
            ¡Explorá nuestra selección de frutas y verduras frescas!
          </p>

          <Link to="/productos" className={styles.primaryButton}>
            Explorar productos
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className={styles.container}>
      <div className={styles.pageHeader}>
        <span className={styles.eyebrow}>TU SELECCIÓN</span>
        <h1 className={styles.title}>Mi carrito</h1>

        <p className={styles.subtitle}>
          Tenés {totalUnidades}{" "}
          {totalUnidades === 1 ? "unidad" : "unidades"} en tu carrito.
        </p>
      </div>

      <div className={styles.cartLayout}>
        <div className={styles.products}>
          {carrito.map((producto) => {
            const stockDisponible = Number(producto.stock);
            const limiteStock =
              Number.isFinite(stockDisponible) &&
              producto.cantidad >= stockDisponible;

            return (
              <article key={producto.id} className={styles.product}>
                <Link
                  to={`/producto/${producto.id}`}
                  className={styles.imageLink}
                >
                  <img
                    src={producto.imagen}
                    alt={producto.nombre}
                    className={styles.image}
                  />
                </Link>

                <div className={styles.productInfo}>
                  <div className={styles.productHeader}>
                    <div>
                      <span className={styles.productLabel}>
                        PRODUCTO FRESCO
                      </span>

                      <Link
                        to={`/producto/${producto.id}`}
                        className={styles.productTitle}
                      >
                        <h2>{producto.nombre}</h2>
                      </Link>
                    </div>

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
                    ARS ${formatoPrecio(producto.precio)}
                    <span> por unidad</span>
                  </p>

                  <div className={styles.productFooter}>
                    <div>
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
                          disabled={limiteStock}
                          aria-label={`Aumentar cantidad de ${producto.nombre}`}
                        >
                          +
                        </button>
                      </div>

                      {limiteStock && (
                        <span className={styles.stockMessage}>
                          Stock máximo alcanzado
                        </span>
                      )}
                    </div>

                    <div className={styles.subtotalContainer}>
                      <span>Subtotal</span>
                      <p className={styles.subtotal}>
                        ${formatoPrecio(
                          Number(producto.precio) * producto.cantidad
                        )}
                      </p>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <aside className={styles.summary}>
          <span className={styles.summaryLabel}>RESUMEN</span>
          <h2>Tu compra</h2>

          <div className={styles.summaryRow}>
            <span>Productos diferentes</span>
            <span>{carrito.length}</span>
          </div>

          <div className={styles.summaryRow}>
            <span>Unidades totales</span>
            <span>{totalUnidades}</span>
          </div>

          <div className={styles.summaryRow}>
            <span>Subtotal</span>
            <span>ARS ${formatoPrecio(total)}</span>
          </div>

          <div className={styles.totalRow}>
            <span>Total</span>
            <strong>ARS ${formatoPrecio(total)}</strong>
          </div>

          <p className={styles.summaryNote}>
            🌱 Productos frescos, seleccionados con cuidado.
          </p>

          <Link to="/productos" className={styles.continueButton}>
            Seguir comprando
          </Link>

          <button
            type="button"
            className={styles.clearButton}
            onClick={manejarVaciar}
          >
            Vaciar carrito
          </button>
        </aside>
      </div>
    </section>
  );
};

export default Carrito;
