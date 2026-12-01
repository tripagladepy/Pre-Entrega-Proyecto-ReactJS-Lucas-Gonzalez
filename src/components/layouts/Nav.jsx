
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/useAuth.js";
import styles from "./Nav.module.css";

const Nav = () => {
  const { usuario, rol, cargando, cerrarSesion } = useAuth();
  const navigate = useNavigate();

  const manejarCerrarSesion = async () => {
    try {
      await cerrarSesion();
      navigate("/login");
    } catch (error) {
      console.error("Error al cerrar sesión:", error);
      alert("No se pudo cerrar la sesión.");
    }
  };

  return (
    <nav className={styles.navContainer}>
      <ul className={styles.navList}>
        <li>
          <Link to="/" className={styles.navLink}>
            Inicio
          </Link>
        </li>

        <li>
          <Link to="/productos" className={styles.navLink}>
            Productos
          </Link>
        </li>

        <li>
          <Link to="/carrito" className={styles.navLink}>
            Carrito
          </Link>
        </li>

        <li>
          <Link to="/contacto" className={styles.navLink}>
            Contacto
          </Link>
        </li>

        {!cargando && !usuario && (
          <li>
            <Link to="/login" className={styles.navLink}>
              Iniciar sesión
            </Link>
          </li>
        )}

        {!cargando && usuario && rol === "admin" && (
          <li>
            <Link
              to="/admin/agregar-producto"
              className={styles.navLink}
            >
              Agregar producto
            </Link>
          </li>
        )}

        {!cargando && usuario && (
          <li>
            <button
              type="button"
              onClick={manejarCerrarSesion}
              className={`${styles.navLink} ${styles.navButton}`}
            >
              Cerrar sesión
            </button>
          </li>
        )}
      </ul>
    </nav>
  );
};

export default Nav;
