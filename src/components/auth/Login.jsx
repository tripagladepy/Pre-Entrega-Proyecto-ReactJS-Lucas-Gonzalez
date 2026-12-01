
import { useState } from "react";
import { useAuth } from "../../context/useAuth.js";
import { useNavigate } from "react-router-dom";

function Login() {
  const { iniciarSesion, registrar } = useAuth();
  const navigate = useNavigate();

  const [modoRegistro, setModoRegistro] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [cargando, setCargando] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setCargando(true);

    try {
      if (modoRegistro) {
        await registrar(email, password);
      } else {
        await iniciarSesion(email, password);
      }

      navigate("/");
    } catch (error) {
      console.error(error);

      if (error.code === "auth/email-already-in-use") {
        setError("Ese email ya está registrado.");
      } else if (error.code === "auth/weak-password") {
        setError("La contraseña debe tener al menos 6 caracteres.");
      } else if (error.code === "auth/invalid-email") {
        setError("El email no es válido.");
      } else {
        setError(
          modoRegistro
            ? "No se pudo crear la cuenta. Revisá los datos y las reglas de Firestore."
            : "No se pudo iniciar sesión. Revisá tus datos."
        );
      }
    } finally {
      setCargando(false);
    }
  };

  return (
    <section>
      <h1>{modoRegistro ? "Crear cuenta" : "Iniciar sesión"}</h1>

      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor="email">Email</label>
          <input
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <div>
          <label htmlFor="password">Contraseña</label>
          <input
            id="password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            minLength={6}
            required
          />
        </div>

        {error && <p role="alert">{error}</p>}

        <button type="submit" disabled={cargando}>
          {cargando
            ? "Procesando..."
            : modoRegistro
              ? "Crear cuenta"
              : "Ingresar"}
        </button>
      </form>

      <p>
        {modoRegistro
          ? "¿Ya tenés una cuenta?"
          : "¿Todavía no tenés una cuenta?"}
      </p>

      <button
        type="button"
        onClick={() => {
          setModoRegistro((modo) => !modo);
          setError("");
        }}
      >
        {modoRegistro
          ? "Iniciar sesión"
          : "Registrarme"}
      </button>
    </section>
  );
}

export default Login;
