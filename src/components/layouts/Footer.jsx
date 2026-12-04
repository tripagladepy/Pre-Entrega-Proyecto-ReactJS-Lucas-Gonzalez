
import styles from "./Footer.module.css";

const Footer = () => {
  const anioActual = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <section className={styles.companyInfo}>
        <h2 className={styles.companyTitle}>Frutería</h2>

        <p className={styles.companyDescription}>
          Frutas y verduras seleccionadas para disfrutar
          de productos frescos todos los días.
        </p>
      </section>

      <section className={styles.teamSection}>
        <h2 className={styles.teamTitle}>Desarrollado por</h2>

        <article className={styles.authorCard}>
          <span className={styles.authorIcon}>🌱</span>
          <h3>Lucas González</h3>
          <p>Desarrollo Frontend</p>
        </article>
      </section>

      <div className={styles.copyrightContainer}>
        <p className={styles.copyright}>
          © {anioActual}{" "}
          <span className={styles.brand}>Frutería</span>
          {" "}– Todos los derechos reservados
        </p>
      </div>
    </footer>
  );
};

export default Footer;
