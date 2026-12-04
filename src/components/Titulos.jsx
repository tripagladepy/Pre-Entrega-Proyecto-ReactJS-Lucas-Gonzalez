
import styles from "./Titulos.module.css";

const Titulos = ({ children }) => {
  return (
    <section className={styles.contenedor}>
      {children}
    </section>
  );
};

export default Titulos;
