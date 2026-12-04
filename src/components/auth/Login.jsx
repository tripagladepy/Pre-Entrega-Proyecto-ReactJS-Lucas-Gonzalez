
import { useState } from "react";
import { useAuth } from "../../context/useAuth.js";
import { useNavigate } from "react-router-dom";
import styles from "./Login.module.css";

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
      } else if (
        error.code === "auth/invalid-credential" ||
        error.code === "auth/user-not-found" ||
        error.code === "auth/wrong-password"
      ) {
        setError("El email o la contraseña son incorrectos.");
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

  const cambiarModo = () => {
    setModoRegistro((modo) => !modo);
    setError("");
    setPassword("");
  };

  return (
    <main className={styles.page}>
      <section className={styles.card}>
        <header className={styles.header}>
          <div className={styles.iconWrapper}>
            <span role="img" aria-label="Naranja">
              🍊
            </span>
          </div>

          <span className={styles.eyebrow}>FRUTERÍA</span>

          <h1>
            {modoRegistro ? "Crear una cuenta" : "¡Qué bueno verte!"}
          </h1>

          <p>
            {modoRegistro
              ? "Registrate para disfrutar de nuestros productos frescos."
              : "Ingresá a tu cuenta y descubrí nuestra selección de productos."}
          </p>
        </header>

        <form onSubmit={handleSubmit} className={styles.form}>
          <div className={styles.field}>
            <label htmlFor="email">Correo electrónico</label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="nombre@ejemplo.com"
              autoComplete="email"
              required
            />
          </div>

          <div className={styles.field}>
            <label htmlFor="password">Contraseña</label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Mínimo 6 caracteres"
              autoComplete={
                modoRegistro ? "new-password" : "current-password"
              }
              minLength={6}
              required
            />
          </div>

          {error && (
            <p className={styles.error} role="alert">
              {error}
            </p>
          )}

          <button
            type="submit"
            className={styles.submitButton}
            disabled={cargando}
          >
            {cargando
              ? "Procesando..."
              : modoRegistro
                ? "Crear mi cuenta"
                : "Ingresar"}
          </button>
        </form>

        <div className={styles.switchMode}>
          <p>
            {modoRegistro
              ? "¿Ya tenés una cuenta?"
              : "¿Todavía no tenés una cuenta?"}
          </p>

          <button
            type="button"
            onClick={cambiarModo}
            className={styles.switchButton}
          >
            {modoRegistro ? "Iniciar sesión" : "Registrarme"}
          </button>
        </div>

        <footer className={styles.footer}>
          <span>🌱</span>
          Productos frescos, seleccionados con cuidado.
        </footer>
      </section>
    </main>
  );
}

export default Login;
