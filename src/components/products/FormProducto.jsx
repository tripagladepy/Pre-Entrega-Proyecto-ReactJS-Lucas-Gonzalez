
import styles from "./FormProducto.module.css";

const FormProducto = ({
  manejarCambio,
  manejarEnvio,
  datosForm,
  cargando,
}) => {
  return (
    <section className={styles.page}>
      <div className={styles.formCard}>
        <div className={styles.header}>
          <span className={styles.eyebrow}>PANEL DE ADMINISTRACIÓN</span>
          <div className={styles.icon}>🍊</div>
          <h2>Agregar producto</h2>
          <p>
            Incorporá nuevos productos a nuestra selección de frutas y
            verduras frescas.
          </p>
        </div>

        <form onSubmit={manejarEnvio} className={styles.form}>
          <div className={styles.field}>
            <label htmlFor="nombre">Nombre del producto</label>
            <input
              id="nombre"
              name="nombre"
              type="text"
              value={datosForm.nombre}
              onChange={manejarCambio}
              placeholder="Ej. Naranjas de ombligo"
              required
            />
          </div>

          <div className={styles.row}>
            <div className={styles.field}>
              <label htmlFor="precio">Precio ($)</label>
              <input
                id="precio"
                name="precio"
                type="number"
                min="1"
                step="0.01"
                value={datosForm.precio}
                onChange={manejarCambio}
                placeholder="Ej. 2500"
                required
              />
            </div>

            <div className={styles.field}>
              <label htmlFor="stock">Stock disponible</label>
              <input
                id="stock"
                name="stock"
                type="number"
                min="0"
                step="1"
                value={datosForm.stock}
                onChange={manejarCambio}
                placeholder="Ej. 20"
                required
              />
            </div>
          </div>

          <div className={styles.field}>
            <label htmlFor="urlImagen">Imagen del producto</label>
            <input
              id="urlImagen"
              name="urlImagen"
              type="url"
              value={datosForm.urlImagen}
              onChange={manejarCambio}
              placeholder="https://..."
              required
            />
            <span className={styles.helper}>
              Pegá la dirección directa de la imagen del producto.
            </span>
          </div>

          <button
            type="submit"
            className={styles.submitButton}
            disabled={cargando}
          >
            {cargando ? "Guardando producto..." : "＋ Guardar producto"}
          </button>
        </form>

        <div className={styles.footer}>
          <span>🌱</span>
          Productos frescos, seleccionados con cuidado.
        </div>
      </div>
    </section>
  );
};

export default FormProducto;
