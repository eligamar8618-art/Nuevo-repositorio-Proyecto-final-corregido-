#  Proyecto Full Stack: Sistema de Autenticación con Angular y Express

Este proyecto implementa un sistema de autenticación completo (Registro, Login, Protección de Rutas y Logout) utilizando **Express/Node.js** (Backend) y **Angular** (Frontend).

## 🗂️ Estructura del Proyecto

El proyecto está dividido en dos directorios principales:

1.  **`/backend`**: Servidor API RESTful para autenticación y datos.
2.  **`/frontend`**: Aplicación web SPA construida con Angular.

---

## ⚙️ 1. Configuración y Ejecución del Backend

### Pasos

1.  Abre la terminal y navega al directorio `/backend`.
2.  **Instala las dependencias:** `npm install`
3.  **Inicia el servidor:** `node server.js`
    *(Debe decir: "Servidor corriendo en el puerto 3000" y "Conexión exitosa a MongoDB".)*

---

## 🖥️ 2. Configuración y Ejecución del Frontend

### Pasos

1.  Abre una **segunda** terminal y navega al directorio `/frontend`.
2.  **Instala las dependencias:** `npm install`
3.  **Inicia la aplicación Angular:** `ng serve`

---

## 📋 3. Funcionalidad Clave

* **Autenticación Completa:** Registro, Login, y Cierre de Sesión.
* **Ruta Protegida:** La ruta `/dashboard` está protegida por un Guardián (`authGuard`) y requiere un token válido para acceder.
* **Visualización de Datos:** El Dashboard carga y muestra datos de ejemplo del Backend utilizando la directiva `*ngFor`.