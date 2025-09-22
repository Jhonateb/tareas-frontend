# Proyecto: CRUD de Tareas (Frontend)

Esta es la interfaz de usuario para la aplicación de gestión de tareas, desarrollada con React. La aplicación permite a los usuarios registrarse, iniciar sesión y administrar sus tareas personales de forma interactiva.

## ✨ Características

-   **Flujo de Autenticación:** Formularios de Registro e Inicio de Sesión que se comunican con el backend.
-   **Rutas Protegidas:** El acceso a la página de tareas está restringido a usuarios autenticados.
-   **Interfaz Interactiva:** Permite crear, visualizar, marcar como completada y eliminar tareas en tiempo real.
-   **Manejo de Estados:** La UI informa al usuario sobre estados de carga, errores y cuando no hay tareas para mostrar.
-   **Diseño Responsivo:** La interfaz se adapta a diferentes tamaños de pantalla, desde móvil hasta escritorio, gracias a Tailwind CSS.

## 🛠️ Tecnologías Utilizadas

-   **Librería:** React (con Vite)
-   **Enrutamiento:** React Router DOM
-   **Manejo de Estado:** React Context API
-   **Peticiones HTTP:** Axios
-   **Estilos:** Tailwind CSS

## 🚀 Cómo Ejecutar el Proyecto

1.  Clonar el repositorio:
    ```bash
    git clone [https://github.com/tu-usuario/nombre-del-repo-frontend.git](https://github.com/tu-usuario/nombre-del-repo-frontend.git)
    ```
2.  Navegar a la carpeta del proyecto:
    ```bash
    cd nombre-del-repo-frontend
    ```
3.  Instalar las dependencias:
    ```bash
    npm install
    ```
4.  Asegurarse de que el [servidor del backend](https://github.com/tu-usuario/nombre-del-repo-backend) esté corriendo en `http://localhost:3000`.

5.  Iniciar la aplicación en modo de desarrollo:
    ```bash
    npm run dev
    ```
La aplicación estará disponible en `http://localhost:5173`.