
import { useState } from "react";
import {
  addDoc,
  collection,
  serverTimestamp,
} from "firebase/firestore";

import { db } from "../../firebase/config";
import FormProducto from "./FormProducto";

const FormProductoContainer = () => {
  const [datosForm, setDatosForm] = useState({
    nombre: "",
    precio: "",
    stock: "",
    urlImagen: "",
  });

  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState("");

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
    const urlImagen = datosForm.urlImagen.trim();

    if (!nombre || precio <= 0 || stock < 0) {
      setError("Revisá el nombre, precio y stock.");
      return;
    }

    if (!urlImagen) {
      setError("Pegá una URL de imagen del producto.");
      return;
    }

    setCargando(true);

    try {
      await addDoc(collection(db, "productos"), {
        nombre,
        precio,
        stock,
        imagen: urlImagen,
        creadoEn: serverTimestamp(),
      });

      alert("Producto guardado correctamente.");

      setDatosForm({
        nombre: "",
        precio: "",
        stock: "",
        urlImagen: "",
      });
    } catch (error) {
      console.error(error);
      setError("No se pudo guardar el producto en Firebase.");
    } finally {
      setCargando(false);
    }
  };

  return (
    <>
      <FormProducto
        manejarCambio={manejarCambio}
        manejarEnvio={manejarEnvio}
        datosForm={datosForm}
        cargando={cargando}
      />

      {error && <p role="alert">{error}</p>}
    </>
  );
};

export default FormProductoContainer;
