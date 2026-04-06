# CIVA BUS - Panel de Control React

Interfaz de usuario desarrollada en **React** para la administración visual de la flota. Este proyecto representa la elección tecnológica definitiva para el ecosistema de **CIVA** tras una comparativa técnica exhaustiva.

### El Reto: Decisión Tecnológica

Durante la fase de mi formacion backend, se evaluaron **Angular** y **React** como opciones principales. Gracias a este reto técnico, se determinó que la flexibilidad de **React 18** y su ecosistema de Hooks ofrecían la agilidad necesaria para los requerimientos de la empresa, estableciendo a React como la tecnología estándar para nuestro desarrollo frontend.

### Características y Funcionalidades

* **Visualización de Flota:** Tabla interactiva con sincronización directa a la base de datos de CIVA.
* **Búsquedas Robustas:** Implementación de filtrado dinámico prioritario por **ID de Bus**, optimizado para el usuario.
* **Control de Estados:** Sistema de badges inteligentes para diferenciar unidades en **ACTIVO** o **MANTENIMIENTO**.
* **Sincronización:** Consumo de API REST mediante **Axios** con estados de carga (`isLoading`) y manejo de errores.
* **Diseño Profesional:** Estilizado con **Bootstrap 5** para una interfaz limpia, responsiva y corporativa.

### Estructura de Desarrollo

* **Hooks de React:** Gestión eficiente del estado global y ciclo de vida con `useState` y `useEffect`.
* **Service Pattern:** Modularización de peticiones HTTP en la capa de `BusService.js`.
* **Clean Architecture:** Separación estricta entre la lógica de negocio y la presentación visual.

### Tecnologías

* **Librería:** React 18 (Vite)
* **Estilos:** Bootstrap 5
* **Comunicación:** Axios
* **IDE:** Visual Studio Code
