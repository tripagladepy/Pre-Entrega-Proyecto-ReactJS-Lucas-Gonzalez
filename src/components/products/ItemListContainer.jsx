
import { useState, useEffect, useMemo } from "react";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../../firebase/config";
import ItemList from "./ItemList";
import estilos from "./ItemListContainer.module.css";

const PRODUCTOS_POR_PAGINA = 6;

const normalizarTexto = (texto) =>
  texto
    .trim()
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");

const ItemListContainer = () => {
  const [productos, setProductos] = useState([]);
  const [busqueda, setBusqueda] = useState("");
  const [paginaActual, setPaginaActual] = useState(1);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const obtenerProductos = async () => {
      try {
        setCargando(true);
        setError(null);

        const consulta = await getDocs(collection(db, "productos"));

        const listaProductos = consulta.docs.map((documento) => ({
          id: documento.id,
          ...documento.data(),
        }));

        setProductos(listaProductos);
      } catch (error) {
        console.error("Error al obtener productos:", error);
        setError("No se pudieron cargar los productos. Intentá nuevamente.");
      } finally {
        setCargando(false);
      }
    };

    obtenerProductos();
  }, []);

  const productosFiltrados = useMemo(() => {
    const textoBusqueda = normalizarTexto(busqueda);

    return productos.filter((producto) =>
      normalizarTexto(producto.nombre ?? "").includes(textoBusqueda)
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

  const paginaAnterior = () => {
    setPaginaActual((pagina) => Math.max(1, pagina - 1));
  };

  const paginaSiguiente = () => {
    setPaginaActual((pagina) => Math.min(totalPaginas, pagina + 1));
  };

  if (cargando) {
    return (
      <div className={estilos.statusMessage}>
        <span className={estilos.loader}></span>
        Cargando productos frescos...
      </div>
    );
  }

  if (error) {
    return (
      <div className={estilos.statusMessage} role="alert">
        {error}
      </div>
    );
  }

  return (
    <section className={estilos.container}>
      <header className={estilos.header}>
        <span className={estilos.eyebrow}>DIRECTO DE NUESTRA FRUTERÍA</span>
        <h1>Productos frescos</h1>
        <p>Elegí tus frutas y verduras favoritas.</p>
      </header>

      <div className={estilos.catalogoControles}>
        <div className={estilos.searchWrapper}>
          <span className={estilos.searchIcon} aria-hidden="true">
            🔎
          </span>

          <input
            id="busqueda-productos"
            type="search"
            value={busqueda}
            onChange={manejarBusqueda}
            placeholder="¿Qué estás buscando?"
            aria-label="Buscar productos por nombre"
            className={estilos.buscador}
          />

          {busqueda && (
            <button
              type="button"
              className={estilos.limpiarBusqueda}
              onClick={() => {
                setBusqueda("");
                setPaginaActual(1);
              }}
              aria-label="Limpiar búsqueda"
            >
              ×
            </button>
          )}
        </div>

        <p className={estilos.resultados}>
          {productosFiltrados.length}{" "}
          {productosFiltrados.length === 1
            ? "producto encontrado"
            : "productos encontrados"}
        </p>
      </div>

      {productosFiltrados.length === 0 ? (
        <div className={estilos.emptyState}>
          <span>🍊</span>
          <h2>No encontramos ese producto</h2>
          <p>Probá con otro nombre o limpiá la búsqueda.</p>
          <button
            type="button"
            onClick={() => setBusqueda("")}
          >
            Ver todos los productos
          </button>
        </div>
      ) : (
        <>
          <ItemList productos={productosPaginados} />

          {totalPaginas > 1 && (
            <nav
              className={estilos.paginacion}
              aria-label="Paginación de productos"
            >
              <button
                type="button"
                onClick={paginaAnterior}
                disabled={paginaActual === 1}
              >
                ← Anterior
              </button>

              <span>
                Página <strong>{paginaActual}</strong> de {totalPaginas}
              </span>

              <button
                type="button"
                onClick={paginaSiguiente}
                disabled={paginaActual === totalPaginas}
              >
                Siguiente →
              </button>
            </nav>
          )}
        </>
      )}
    </section>
  );
};

export default ItemListContainer;
