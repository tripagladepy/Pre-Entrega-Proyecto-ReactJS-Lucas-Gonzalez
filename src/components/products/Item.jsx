
import { useState } from "react";
import { Link } from "react-router-dom";
import { deleteDoc, doc } from "firebase/firestore";
import { db } from "../../firebase/config";
import { useAuth } from "../../context/useAuth.js";
import BotonFavorito from "../BotonFavorito";
import styles from "./Item.module.css";

const Item = ({ id, nombre, precio, imagen }) => {
    const { usuario, rol } = useAuth();
    const [eliminando, setEliminando] = useState(false);

    const esAdmin = usuario && rol === "admin";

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
                <img src={imagen} alt={nombre} className={styles.image} />
            </Link>

            <Link to={`/producto/${id}`} className={styles.titleLink}>
                <h2 className={styles.title}>{nombre}</h2>
            </Link>

            <p className={styles.price}>
                ARS ${Number(precio).toLocaleString("es-AR")}
            </p>

            <div className={styles.actions}>
                <BotonFavorito />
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
        </article>
    );
};

export default Item;
