
# 🎸 GuitarLA - Tienda de Guitarras y Cursos de Música

**GuitarLA** es una plataforma web dinámica desarrollada en **React** y **Vite**, integrada con **Supabase** como Backend-as-a-Service. El sitio funciona como tienda en línea de instrumentos y catálogo de cursos de música, ofreciendo una experiencia interactiva de navegación, carrito de compras y persistencia de datos.

---

## 🚀 Componentes y Arquitectura

El proyecto está estructurado de manera modular para facilitar el mantenimiento y la escalabilidad de la aplicación:

*   **🏠 Páginas y Secciones Clave:**
    *   `Inicio.jsx`: Portada principal con promociones, guitarras destacadas y accesos rápidos.
    *   `Tienda.jsx`: Catálogo interactivo de guitarras disponibles.
    *   `Cursos.jsx`: Sección informativa y catálogo de cursos de aprendizaje musical.
    *   `Nosotros.jsx`: Información sobre la historia de la marca y el equipo.
    *   `Soporte.jsx`: Canal de atención al cliente y resolución de dudas.
*   **🧩 Componentes de Interfaz:**
    *   `Layout.jsx`: Estructura global y envoltura de la aplicación (Header, Footer, Navegación).
    *   `Header.jsx`: Barra de navegación responsive y control dinámico del carrito de compras.
    *   `Guitar.jsx`: Tarjeta de producto reutilizable para desplegar la información de cada guitarra.

---

## 🔌 Integración con Base de Datos

*   **🔥 Supabase (`/supabase`):** La plataforma utiliza Supabase para consumir la información de los productos y cursos de manera dinámica y en tiempo real, evitando el uso de datos estáticos y facilitando la administración del inventario.

---

## 🛠️ Tecnologías Utilizadas

*   **Frontend:** React (componentes `.jsx`), CSS Modular (estilos en `App.css` y `index.css`).
*   **Backend & DB:** Supabase.
*   **Herramienta de Construcción:** Vite (configurado en `vite.config.js`).
*   **Calidad de Código:** ESLint (configurado en `eslint.config.js`).
*   **Control de Versiones:** Git & GitHub.

---

## 📦 Instalación y Configuración Local

Sigue estos pasos para ejecutar la tienda en tu entorno de desarrollo local:

1. Clonar el repositorio:
   ```bash
   git clone [https://github.com/sergarciap88/tu-repositorio.git](https://github.com/sergarciap88/tu-repositorio.git)
