
import { useEffect, useState } from "react";
import {
  onAuthStateChanged,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
} from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";

import { auth, db } from "../firebase/config";
import { AuthContext } from "./AuthContext.js";

export function AuthProvider({ children }) {
  const [usuario, setUsuario] = useState(null);
  const [rol, setRol] = useState(null);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    const cancelarSuscripcion = onAuthStateChanged(
      auth,
      async (usuarioActual) => {
        setCargando(true);

        if (!usuarioActual) {
          setUsuario(null);
          setRol(null);
          setCargando(false);
          return;
        }

        setUsuario(usuarioActual);

        try {
          const referenciaUsuario = doc(
            db,
            "usuarios",
            usuarioActual.uid
          );

          const documentoUsuario = await getDoc(referenciaUsuario);

          if (documentoUsuario.exists()) {
            const datosUsuario = documentoUsuario.data();
            setRol(datosUsuario.rol ?? null);
          } else {
            setRol(null);
          }
        } catch (error) {
          console.error("Error al obtener el rol:", error);
          setRol(null);
        } finally {
          setCargando(false);
        }
      }
    );

    return cancelarSuscripcion;
  }, []);

  const registrar = (email, password) => {
    return createUserWithEmailAndPassword(auth, email, password);
  };

  const iniciarSesion = (email, password) => {
    return signInWithEmailAndPassword(auth, email, password);
  };

  const cerrarSesion = () => {
    return signOut(auth);
  };

  const valor = {
    usuario,
    rol,
    cargando,
    registrar,
    iniciarSesion,
    cerrarSesion,
  };

  return (
    <AuthContext.Provider value={valor}>
      {children}
    </AuthContext.Provider>
  );
}
