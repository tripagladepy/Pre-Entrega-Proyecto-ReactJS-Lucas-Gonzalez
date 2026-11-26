
const FormProducto = ({
  manejarCambio,
  manejarEnvio,
  datosForm,
  cargando,
}) => {
  return (
    <form onSubmit={manejarEnvio}>
      <h3>Agregar Nuevo Producto</h3>

      <div>
        <label htmlFor="nombre">Nombre:</label>
        <input
          id="nombre"
          name="nombre"
          type="text"
          value={datosForm.nombre}
          onChange={manejarCambio}
          required
        />
      </div>

      <div>
        <label htmlFor="precio">Precio:</label>
        <input
          id="precio"
          name="precio"
          type="number"
          min="1"
          value={datosForm.precio}
          onChange={manejarCambio}
          required
        />
      </div>

      <div>
        <label htmlFor="stock">Stock:</label>
        <input
          id="stock"
          name="stock"
          type="number"
          min="0"
          value={datosForm.stock}
          onChange={manejarCambio}
          required
        />
      </div>

      <div>
        <label htmlFor="urlImagen">URL de imagen:</label>
        <input
          id="urlImagen"
          name="urlImagen"
          type="url"
          value={datosForm.urlImagen}
          onChange={manejarCambio}
          placeholder="https://..."
        />
      </div>

      <button type="submit" disabled={cargando}>
        {cargando ? "Guardando..." : "Guardar Producto"}
      </button>
    </form>
  );
};

export default FormProducto;
