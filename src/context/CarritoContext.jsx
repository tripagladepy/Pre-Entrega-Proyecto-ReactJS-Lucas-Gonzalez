import { useState } from "react";
import { CarritoContext } from "./CarritoContext.js";


export function CarritoProvider({ children }) {
  const [carrito, setCarrito] = useState([]);

  const agregarProducto = (producto) => {
    setCarrito((carritoAnterior) => {
      const productoExistente = carritoAnterior.find(
        (item) => item.id === producto.id
      );

      if (productoExistente) {
        return carritoAnterior.map((item) =>
          item.id === producto.id
            ? { ...item, cantidad: item.cantidad + 1 }
            : item
        );
      }

      return [...carritoAnterior, { ...producto, cantidad: 1 }];
    });
  };

  const quitarProducto = (id) => {
    setCarrito((carritoAnterior) =>
      carritoAnterior.filter((item) => item.id !== id)
    );
  };

  const incrementarCantidad = (id) => {
    setCarrito((carritoAnterior) =>
      carritoAnterior.map((item) =>
        item.id === id
          ? { ...item, cantidad: item.cantidad + 1 }
          : item
      )
    );
  };

  const decrementarCantidad = (id) => {
    setCarrito((carritoAnterior) =>
      carritoAnterior
        .map((item) =>
          item.id === id
            ? { ...item, cantidad: item.cantidad - 1 }
            : item
        )
        .filter((item) => item.cantidad > 0)
    );
  };

  const vaciarCarrito = () => {
    setCarrito([]);
  };

  const total = carrito.reduce(
    (acumulado, item) =>
      acumulado + Number(item.precio) * item.cantidad,
    0
  );

  const valor = {
    carrito,
    agregarProducto,
    quitarProducto,
    incrementarCantidad,
    decrementarCantidad,
    vaciarCarrito,
    total,
  };

  return (
    <CarritoContext.Provider value={valor}>
      {children}
    </CarritoContext.Provider>
  );
}