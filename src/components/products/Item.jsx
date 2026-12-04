
import { useState } from "react";
import { Link } from "react-router-dom";
import { deleteDoc, doc } from "firebase/firestore";
import { db } from "../../firebase/config";
import { useAuth } from "../../context/useAuth.js";
import BotonFavorito from "../BotonFavorito";
import styles from "./Item.module.css";

const Item = ({ id, nombre, precio, imagen, stock }) => {
  const { usuario, rol } = useAuth();
  const [eliminando, setEliminando] = useState(false);

  const esAdmin = usuario && rol === "admin";
  const stockDisponible = Number(stock) > 0;

  const manejarEliminar = async () => {
    const confirmar = window.confirm(
      `¿Seguro que querés eliminar "${nombre}"?`
    );

    if (!confirmar) return;

    try {
      setEliminando(true);
      await deleteDoc(doc(db, "productos", id));
    } catch (error) {
      console.error("Error al eliminar producto:", error);
      alert("No se pudo eliminar el producto.");
    } finally {
      setEliminando(false);
    }
  };

  return (
    <article className={styles.card}>
      <Link to={`/producto/${id}`} className={styles.imageLink}>
        {imagen ? (
          <img src={imagen} alt={nombre} className={styles.image} />
        ) : (
          <div className={styles.imagePlaceholder}>
            <span>🍊</span>
            <p>Imagen no disponible</p>
          </div>
        )}

        <span
          className={`${styles.stockBadge} ${
            stockDisponible ? styles.inStock : styles.outOfStock
          }`}
        >
          {stock === undefined
            ? "Consultar stock"
            : stockDisponible
              ? "Disponible"
              : "Sin stock"}
        </span>
      </Link>

      <div className={styles.info}>
        <Link to={`/producto/${id}`} className={styles.titleLink}>
          <h2 className={styles.title}>{nombre}</h2>
        </Link>

        <p className={styles.price}>
          ${Number(precio).toLocaleString("es-AR")}
          <span> ARS</span>
        </p>

        <div className={styles.actions}>
          <Link to={`/producto/${id}`} className={styles.detailButton}>
            Ver producto
            <span aria-hidden="true"> →</span>
          </Link>

          <div className={styles.favorite}>
            <BotonFavorito />
          </div>
        </div>

        {esAdmin && (
          <div className={styles.adminActions}>
            <Link to={`/admin/editar-producto/${id}`}>
              Editar
            </Link>

            <button
              type="button"
              onClick={manejarEliminar}
              disabled={eliminando}
            >
              {eliminando ? "Eliminando..." : "Eliminar"}
            </button>
          </div>
        )}
      </div>
    </article>
  );
};

export default Item;
