
import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/useAuth.js";
import styles from "./Nav.module.css";

const Nav = () => {
  const { usuario, rol, cargando, cerrarSesion } = useAuth();
  const navigate = useNavigate();

  const obtenerClaseLink = ({ isActive }) =>
    `${styles.navLink} ${isActive ? styles.active : ""}`;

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
    <nav className={styles.navContainer} aria-label="Navegación principal">
      <ul className={styles.navList}>
        <li>
          <NavLink to="/" end className={obtenerClaseLink}>
            Inicio
          </NavLink>
        </li>

        <li>
          <NavLink to="/productos" className={obtenerClaseLink}>
            Productos
          </NavLink>
        </li>

        <li>
          <NavLink to="/carrito" className={obtenerClaseLink}>
            Carrito
          </NavLink>
        </li>

        <li>
          <NavLink to="/contacto" className={obtenerClaseLink}>
            Contacto
          </NavLink>
        </li>

        {!cargando && !usuario && (
          <li>
            <NavLink to="/login" className={obtenerClaseLink}>
              Iniciar sesión
            </NavLink>
          </li>
        )}

        {!cargando && usuario && rol === "admin" && (
          <li>
            <NavLink
              to="/admin/agregar-producto"
              className={obtenerClaseLink}
            >
              Agregar producto
            </NavLink>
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
