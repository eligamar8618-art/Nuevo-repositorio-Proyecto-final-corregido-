# 🚀 Proyecto Full Stack: Sistema de Autenticación con Angular y Express

Este proyecto implementa un sistema básico de autenticación completo (Registro, Login, Protección de Rutas y Logout) utilizando **Express/Node.js** (Backend) y **Angular** (Frontend).

## 🗂️ Estructura del Proyecto

El proyecto está dividido en dos directorios principales:

1.  **`/backend`**: Servidor API RESTful para autenticación y datos.
2.  **`/frontend`**: Aplicación web SPA construida con Angular.

---

## ⚙️ 1. Configuración y Ejecución del Backend

El backend se ejecuta en el **Puerto 3000**.

### Requisitos

* Node.js (v18+)
* MongoDB Atlas o Servidor local (Configurado en `.env`).

### Pasos

1.  Abre la terminal y navega al directorio `/backend`.
2.  **Instala las dependencias:**
    ```bash
    npm install
    ```
3.  **Configura el archivo `.env`:**
    Crea un archivo llamado `.env` en la carpeta `/backend` y añade tu cadena de conexión a MongoDB.
    ```
    PORT=3000
    MONGO_URI="TU_CADENA_DE_CONEXION_A_MONGODB_AQUI" 
    JWT_SECRET="mi_secreto_seguro"
    ```
4.  **Inicia el servidor:**
    ```bash
    node server.js
    ```
    El servidor debe iniciar sin errores.

---

## 🖥️ 2. Configuración y Ejecución del Frontend

El frontend se ejecuta en el **Puerto 4200**.

### Requisitos

* Angular CLI (v17+)

### Pasos

1.  Abre una **segunda** terminal y navega al directorio `/frontend`.
2.  **Instala las dependencias:**
    ```bash
    npm install
    ```
3.  **Inicia la aplicación Angular:**
    ```bash
    ng serve
    ```

---

## 📋 3. Funcionalidad Implementada

* **Registro y Login:** Comunicación completa con el Backend.
* **Token Management:** El token es recibido y usado para la sesión.
* **Protección de Rutas:** El `auth-guard` bloquea el acceso al Dashboard sin iniciar sesión.
* **Cierre de Sesión (Logout):** El botón de Logout elimina el token y redirige al Login.
* **Visualización de Datos:** El Dashboard muestra una tabla de datos utilizando `*ngFor` y `data binding`.