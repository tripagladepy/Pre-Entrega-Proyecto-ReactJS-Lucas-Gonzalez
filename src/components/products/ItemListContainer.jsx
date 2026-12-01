
import { useState, useEffect, useMemo } from "react";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../../firebase/config";
import ItemList from "./ItemList";
import estilos from "./ItemListContainer.module.css";

const PRODUCTOS_POR_PAGINA = 6;

const ItemListContainer = () => {
    const [productos, setProductos] = useState([]);
    const [busqueda, setBusqueda] = useState("");
    const [paginaActual, setPaginaActual] = useState(1);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const obtenerProductos = async () => {
            try {
                const consulta = await getDocs(collection(db, "productos"));

                const listaProductos = consulta.docs.map((documento) => ({
                    id: documento.id,
                    ...documento.data(),
                }));

                setProductos(listaProductos);
            } catch (error) {
                console.error("Error al obtener productos:", error);
                setError("No se pudieron cargar los productos.");
            } finally {
                setCargando(false);
            }
        };

        obtenerProductos();
    }, []);

    const productosFiltrados = useMemo(() => {
        const texto = busqueda
            .trim()
            .toLowerCase()
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "");

        return productos.filter((producto) =>
            producto.nombre
                .toLowerCase()
                .normalize("NFD")
                .replace(/[\u0300-\u036f]/g, "")
                .includes(texto)
        );
    }, [productos, busqueda]);

    const totalPaginas = Math.ceil(
        productosFiltrados.length / PRODUCTOS_POR_PAGINA
    );

    const productosPaginados = productosFiltrados.slice(
        (paginaActual - 1) * PRODUCTOS_POR_PAGINA,
        paginaActual * PRODUCTOS_POR_PAGINA
    );

    const manejarBusqueda = (evento) => {
        setBusqueda(evento.target.value);
        setPaginaActual(1);
    };

    if (cargando) {
        return (
            <div className={estilos.statusMessage}>
                Cargando productos...
            </div>
        );
    }

    if (error) {
        return (
            <div className={estilos.statusMessage}>
                Error: {error}
            </div>
        );
    }

    return (
        <section className={estilos.container}>
            <h1>Productos</h1>

            <input
                type="search"
                value={busqueda}
                onChange={manejarBusqueda}
                placeholder="Buscar fruta..."
                aria-label="Buscar productos por nombre"
                className={estilos.buscador}
            />

            {productosFiltrados.length === 0 ? (
                <p>No se encontraron productos.</p>
            ) : (
                <>
                    <ItemList productos={productosPaginados} />

                    <div className={estilos.paginacion}>
                        <button
                            type="button"
                            onClick={() =>
                                setPaginaActual((pagina) => pagina - 1)
                            }
                            disabled={paginaActual === 1}
                        >
                            Anterior
                        </button>

                        <span>
                            Página {paginaActual} de {totalPaginas}
                        </span>

                        <button
                            type="button"
                            onClick={() =>
                                setPaginaActual((pagina) => pagina + 1)
                            }
                            disabled={paginaActual === totalPaginas}
                        >
                            Siguiente
                        </button>
                    </div>
                </>
            )}
        </section>
    );
};

export default ItemListContainer;
