import { useContext } from "react";
import { CarritoContext } from "./CarritoContext.js";

export function useCarrito() {
  return useContext(CarritoContext);
}