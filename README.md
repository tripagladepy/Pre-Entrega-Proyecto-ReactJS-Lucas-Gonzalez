# 🍎 Frutería – Proyecto Final React JS

Aplicación web de una tienda online de frutas, desarrollada con React y Firebase como proyecto integrador del curso de React JS.

## 📌 Descripción

Frutería es una aplicación web que permite visualizar productos, buscar frutas, consultar sus detalles y agregarlas a un carrito de compras.

Además, cuenta con un sistema de autenticación de usuarios y un panel de administración que permite gestionar los productos almacenados en Firebase Firestore.

## 🚀 Funcionalidades

### 🛒 Carrito de compras
- Agregar productos al carrito.
- Incrementar y disminuir cantidades.
- Eliminar productos individualmente.
- Vaciar el carrito completo.
- Calcular subtotales y total de compra.
- Gestión del estado global mediante Context API.

### 🔐 Autenticación
- Registro e inicio de sesión.
- Cierre de sesión.
- Autenticación mediante Firebase Authentication.
- Rutas protegidas para usuarios autenticados.
- Acceso administrativo según el rol del usuario.

### 📦 Gestión de productos (CRUD)
- Visualización de productos almacenados en Firestore.
- Creación de nuevos productos.
- Edición y eliminación de productos.
- Validación de formularios.
- Manejo de estados de carga y errores.

### 🔎 Búsqueda y navegación
- Búsqueda de productos.
- Paginación del listado.
- Visualización de detalles de cada producto.

### 📱 Diseño responsive
- Interfaz adaptable a diferentes tamaños de pantalla.
- Navegación y tarjetas de productos adaptadas a dispositivos móviles.

## 🧰 Tecnologías utilizadas

- React
- JavaScript
- Vite
- React Router DOM
- Context API
- Firebase Authentication
- Firebase Firestore
- CSS Modules
- Git y GitHub
- Vercel

## ⚙️ Instalación y ejecución local

1. Clonar el repositorio:

   ```bash
   git clone https://github.com/tripagladepy/Pre-Entrega-Proyecto-ReactJS-Lucas-Gonzalez.git
   ```

2. Ingresar a la carpeta del proyecto:

   ```bash
   cd Pre-Entrega-Proyecto-ReactJS-Lucas-Gonzalez
   ```

3. Instalar las dependencias:

   ```bash
   pnpm install
   ```

4. Crear un archivo `.env.local` en la raíz del proyecto y configurar las siguientes variables:

   ```env
   VITE_FIREBASE_API_KEY=tu_api_key
   VITE_FIREBASE_AUTH_DOMAIN=tu_auth_domain
   VITE_FIREBASE_PROJECT_ID=tu_project_id
   VITE_FIREBASE_APP_ID=tu_app_id
   ```

5. Iniciar el servidor de desarrollo:

   ```bash
   pnpm dev
   ```

## 👤 Credenciales de prueba

**Administrador**

- Email: `admin@gmail.com`
- Contraseña: `admin123`

Estas credenciales corresponden al usuario administrador de prueba configurado en Firebase.

## 🌐 Enlaces

- **Repositorio GitHub:** https://github.com/tripagladepy/Pre-Entrega-Proyecto-ReactJS-Lucas-Gonzalez
- **Aplicación desplegada:** https://pre-entrega-proyecto-react-js-lucas.vercel.app

## 👨‍💻 Autor

Lucas González

Proyecto desarrollado como entrega final del curso de React JS.