
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
    doc,
    getDoc,
    updateDoc,
    serverTimestamp,
} from "firebase/firestore";
import { db } from "../../firebase/config";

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
        const obtenerProducto = async () => {
            try {
                const referencia = doc(db, "productos", id);
                const resultado = await getDoc(referencia);

                if (!resultado.exists()) {
                    setError("No se encontró el producto.");
                    return;
                }

                const producto = resultado.data();

                setDatosForm({
                    nombre: producto.nombre ?? "",
                    precio: producto.precio ?? "",
                    stock: producto.stock ?? "",
                    imagen: producto.imagen ?? "",
                });
            } catch (error) {
                console.error("Error al cargar producto:", error);
                setError("No se pudo cargar el producto.");
            } finally {
                setCargando(false);
            }
        };

        obtenerProducto();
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

        if (!nombre || precio <= 0 || stock < 0 || !imagen) {
            setError("Revisá el nombre, precio, stock e imagen.");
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

            alert("Producto actualizado correctamente.");
            navigate("/productos");
        } catch (error) {
            console.error("Error al actualizar producto:", error);
            setError("No se pudo actualizar el producto.");
        } finally {
            setGuardando(false);
        }
    };

    if (cargando) {
        return <p>Cargando producto...</p>;
    }

    if (error && !datosForm.nombre) {
        return <p role="alert">{error}</p>;
    }

    return (
        <section>
            <h1>Editar producto</h1>

            <form onSubmit={manejarEnvio}>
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
                    <label htmlFor="imagen">URL de imagen:</label>
                    <input
                        id="imagen"
                        name="imagen"
                        type="url"
                        value={datosForm.imagen}
                        onChange={manejarCambio}
                        required
                    />
                </div>

                {error && <p role="alert">{error}</p>}

                <button type="submit" disabled={guardando}>
                    {guardando ? "Guardando..." : "Guardar cambios"}
                </button>

                <button
                    type="button"
                    onClick={() => navigate("/productos")}
                >
                    Cancelar
                </button>
            </form>
        </section>
    );
};

export default EditarProductoContainer;
