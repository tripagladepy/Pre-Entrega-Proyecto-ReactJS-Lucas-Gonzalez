import { Routes, Route } from "react-router-dom";
import Layout from "./components/layouts/Layout";
import ItemListContainer from "./components/products/ItemListContainer";
import DetalleProducto from "./components/products/DetalleProducto";
import FormProductoContainer from "./components/products/FormProductoContainer";
import Carrito from "./components/carrito/Carrito";
import Login from "./components/auth/Login";
import RutaProtegida from "./components/auth/RutaProtegida";
import EditarProductoContainer from "./components/products/EditarProductoContainer";
import "./App.css";

const App = () => {
  return (
    <Routes>
      {/* Login fuera del Layout */}
      <Route path="/login" element={<Login />} />

      {/* Rutas que comparten Layout */}
      <Route element={<Layout />}>
        <Route index element={<h1>Inicio</h1>} />

        <Route path="/contacto" element={<h1>Contacto</h1>} />

        <Route path="/productos" element={<ItemListContainer />} />

        <Route path="/producto/:id" element={<DetalleProducto />} />

        <Route
          path="/admin/agregar-producto"
          element={
            <RutaProtegida soloAdmin>
              <FormProductoContainer />
            </RutaProtegida>
          }
        />

        <Route
          path="/admin/editar-producto/:id"
          element={
            <RutaProtegida soloAdmin>
              <EditarProductoContainer />
            </RutaProtegida>
          }
        />

        <Route path="/carrito" element={<Carrito />} />
      </Route>
    </Routes>
  );
};

export default App;
