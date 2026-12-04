
import styles from "./Asistentes.module.css";

const Asistentes = ({ personas }) => {
  return (
    <ul className={styles.cards}>
      {personas.map((persona) => (
        <li key={persona.nombre} className={styles.card}>
          <div className={styles.icono}>🌱</div>

          <p className={styles.name}>{persona.nombre}</p>

          <p className={styles.role}>{persona.tarea}</p>
        </li>
      ))}
    </ul>
  );
};

export default Asistentes;
