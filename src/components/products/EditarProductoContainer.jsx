
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  doc,
  getDoc,
  updateDoc,
  serverTimestamp,
} from "firebase/firestore";

import { db } from "../../firebase/config";
import styles from "./EditarProductoContainer.module.css";

const EditarProductoContainer = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [datosForm, setDatosForm] = useState({
    nombre: "",
    precio: "",
    stock: "",
    imagen: "",
  });

  const [cargando, setCargando] = useState(true);
  const [guardando, setGuardando] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    let componenteActivo = true;

    const obtenerProducto = async () => {
      try {
        setCargando(true);
        setError("");

        const referencia = doc(db, "productos", id);
        const resultado = await getDoc(referencia);

        if (!resultado.exists()) {
          throw new Error("No se encontró el producto.");
        }

        if (componenteActivo) {
          const producto = resultado.data();

          setDatosForm({
            nombre: producto.nombre ?? "",
            precio: producto.precio ?? "",
            stock: producto.stock ?? "",
            imagen: producto.imagen ?? "",
          });
        }
      } catch (error) {
        console.error("Error al cargar producto:", error);

        if (componenteActivo) {
          setError(error.message || "No se pudo cargar el producto.");
        }
      } finally {
        if (componenteActivo) {
          setCargando(false);
        }
      }
    };

    obtenerProducto();

    return () => {
      componenteActivo = false;
    };
  }, [id]);

  const manejarCambio = (evento) => {
    const { name, value } = evento.target;

    setDatosForm((datosAnteriores) => ({
      ...datosAnteriores,
      [name]: value,
    }));
  };

  const manejarEnvio = async (evento) => {
    evento.preventDefault();
    setError("");

    const nombre = datosForm.nombre.trim();
    const precio = Number(datosForm.precio);
    const stock = Number(datosForm.stock);
    const imagen = datosForm.imagen.trim();

    if (
      !nombre ||
      !Number.isFinite(precio) ||
      precio <= 0 ||
      !Number.isInteger(stock) ||
      stock < 0 ||
      !imagen
    ) {
      setError(
        "Revisá los datos: el nombre es obligatorio, el precio debe ser mayor que cero y el stock debe ser un número entero igual o mayor a cero."
      );
      return;
    }

    try {
      new URL(imagen);
    } catch {
      setError("Ingresá una URL de imagen válida.");
      return;
    }

    setGuardando(true);

    try {
      const referencia = doc(db, "productos", id);

      await updateDoc(referencia, {
        nombre,
        precio,
        stock,
        imagen,
        actualizadoEn: serverTimestamp(),
      });

      navigate("/productos");
    } catch (error) {
      console.error("Error al actualizar producto:", error);
      setError("No se pudo actualizar el producto. Intentá nuevamente.");
    } finally {
      setGuardando(false);
    }
  };

  if (cargando) {
    return (
      <div className={styles.statusContainer}>
        <span className={styles.loader}></span>
        <p>Cargando información del producto...</p>
      </div>
    );
  }

  if (error && !datosForm.nombre) {
    return (
      <div className={styles.statusContainer}>
        <p className={styles.errorMessage}>{error}</p>

        <button
          type="button"
          className={styles.secondaryButton}
          onClick={() => navigate("/productos")}
        >
          Volver a productos
        </button>
      </div>
    );
  }

  return (
    <section className={styles.pageContainer}>
      <div className={styles.formCard}>
        <header className={styles.formHeader}>
          <span className={styles.eyebrow}>PANEL DE ADMINISTRACIÓN</span>

          <div className={styles.iconCircle}>🍊</div>

          <h1>Editar producto</h1>

          <p>
            Actualizá la información de nuestros productos y mantené
            tu catálogo siempre al día.
          </p>
        </header>

        <form className={styles.form} onSubmit={manejarEnvio}>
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

          <div className={styles.fieldsRow}>
            <div className={styles.field}>
              <label htmlFor="precio">Precio ($)</label>

              <input
                id="precio"
                name="precio"
                type="number"
                min="0.01"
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
            <label htmlFor="imagen">Imagen del producto</label>

            <input
              id="imagen"
              name="imagen"
              type="url"
              value={datosForm.imagen}
              onChange={manejarCambio}
              placeholder="https://..."
              required
            />

            <span className={styles.helperText}>
              Pegá la dirección directa de la imagen del producto.
            </span>
          </div>

          {datosForm.imagen && (
            <div className={styles.preview}>
              <span>Vista previa</span>

              <img
                src={datosForm.imagen}
                alt="Vista previa del producto"
                onError={(evento) => {
                  evento.currentTarget.style.display = "none";
                }}
                onLoad={(evento) => {
                  evento.currentTarget.style.display = "block";
                }}
              />
            </div>
          )}

          {error && (
            <p className={styles.errorMessage} role="alert">
              {error}
            </p>
          )}

          <div className={styles.actions}>
            <button
              type="submit"
              className={styles.saveButton}
              disabled={guardando}
            >
              {guardando ? "Guardando cambios..." : "✓ Guardar cambios"}
            </button>

            <button
              type="button"
              className={styles.cancelButton}
              onClick={() => navigate("/productos")}
              disabled={guardando}
            >
              Cancelar
            </button>
          </div>
        </form>

        <footer className={styles.formFooter}>
          🌱 Productos frescos, seleccionados con cuidado.
        </footer>
      </div>
    </section>
  );
};

export default EditarProductoContainer;
