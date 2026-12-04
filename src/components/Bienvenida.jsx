
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../firebase/config";
import styles from "./Bienvenida.module.css";

const Bienvenida = () => {
  const [productos, setProductos] = useState([]);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    const obtenerDestacados = async () => {
      try {
        const consulta = await getDocs(collection(db, "productos"));

        const lista = consulta.docs
          .map((documento) => ({
            id: documento.id,
            ...documento.data(),
          }))
          .slice(0, 3);

        setProductos(lista);
      } catch (error) {
        console.error("Error al cargar productos destacados:", error);
      } finally {
        setCargando(false);
      }
    };

    obtenerDestacados();
  }, []);

  return (
    <main className={styles.container}>
      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <span className={styles.eyebrow}>
            FRESCURA NATURAL
          </span>

          <h1>
            Frescura y calidad
            <br />
            en cada elección.
          </h1>

          <p>
            Frutas y verduras seleccionadas con cuidado para
            llevar lo mejor de la naturaleza a tu mesa.
          </p>

          <Link to="/productos" className={styles.heroButton}>
            Explorar productos <span>→</span>
          </Link>

          <span className={styles.heroNote}>
            Productos frescos, seleccionados con cuidado.
          </span>
        </div>

        <div className={styles.heroDecoration} aria-hidden="true">
          <span>🍊</span>
          <span>🍋</span>
          <span>🍃</span>
        </div>
      </section>

      <section className={styles.featured}>
        <div className={styles.sectionHeading}>
          <div>
            <span className={styles.eyebrow}>NUESTRA SELECCIÓN</span>
            <h2>Productos destacados</h2>
            <p>Descubrí algunos de nuestros productos frescos.</p>
          </div>

          <Link to="/productos" className={styles.allProducts}>
            Ver todos los productos →
          </Link>
        </div>

        {cargando ? (
          <p className={styles.status}>Cargando productos...</p>
        ) : productos.length === 0 ? (
          <p className={styles.status}>
            Todavía no hay productos disponibles.
          </p>
        ) : (
          <div className={styles.productGrid}>
            {productos.map((producto) => (
              <article key={producto.id} className={styles.productCard}>
                <Link
                  to={`/producto/${producto.id}`}
                  className={styles.productImageLink}
                >
                  <img
                    src={producto.imagen}
                    alt={producto.nombre}
                    className={styles.productImage}
                  />
                </Link>

                <div className={styles.productInfo}>
                  <h3>{producto.nombre}</h3>

                  <p className={styles.price}>
                    ${Number(producto.precio).toLocaleString("es-AR")}
                    <span> ARS</span>
                  </p>

                  <Link
                    to={`/producto/${producto.id}`}
                    className={styles.detailLink}
                  >
                    Ver producto →
                  </Link>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      <section className={styles.bottomBanner}>
        <span>🌱</span>
        <div>
          <h2>Elegí fresco. Elegí natural.</h2>
          <p>Encontrá tus frutas favoritas en nuestra tienda.</p>
        </div>
        <Link to="/productos">Ir a la tienda →</Link>
      </section>
    </main>
  );
};

export default Bienvenida;
