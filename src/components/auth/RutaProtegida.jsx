import { Navigate } from "react-router-dom";
import { useAuth } from "../../context/useAuth.js";

function RutaProtegida({ children, soloAdmin = false }) {
  const { usuario, rol, cargando } = useAuth();

  if (cargando) {
    return <p>Verificando acceso...</p>;
  }

  if (!usuario) {
    return <Navigate to="/login" replace />;
  }

  if (soloAdmin && rol !== "admin") {
    return <Navigate to="/" replace />;
  }

  return children;
}

export default RutaProtegida;