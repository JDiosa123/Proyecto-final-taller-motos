# 🔧 MotoTaller — Sistema de Agendamiento de Citas

Aplicación web para gestionar citas de un taller de motos. Construida con **Node.js**, **Express** y el motor de plantillas **EJS**.

---

## ¿Qué puede hacer?

- Ver todas las citas agendadas en una tabla
- Agendar una nueva cita con datos del cliente, moto y servicio
- Elegir entre 8 tipos de servicio (cambio de aceite, mantenimiento general, etc.)
- Cambiar el estado de una cita: Pendiente → En proceso → Listo
- Ver el detalle completo de una cita
- Eliminar citas
- Las citas se guardan en `data/citas.json` (sin base de datos externa)

---

## Tecnologías usadas

| Tecnología | Para qué se usa |
|---|---|
| Node.js | Ejecutar el servidor |
| Express.js | Manejar rutas y formularios (POST/GET) |
| EJS | Generar páginas HTML dinámicamente |
| JSON (archivo) | Guardar las citas como base de datos simple |

---

## Cómo ejecutar el proyecto

### 1. Requisito previo
Tener instalado [Node.js](https://nodejs.org/) versión 16 o superior.

### 2. Instalar dependencias

```bash
npm install
```

### 3. Iniciar el servidor

```bash
npm start
```

### 4. Abrir en el navegador

Visita: **http://localhost:3000**

---

## Estructura del proyecto

```
agenda/
├── app.js                  # Servidor: rutas y lógica principal
├── package.json            # Dependencias del proyecto
├── data/
│   └── citas.json          # Base de datos (archivo JSON)
├── views/                  # Plantillas EJS
│   ├── index.ejs           # Lista de citas
│   ├── nueva.ejs           # Formulario nueva cita
│   ├── detalle.ejs         # Detalle de una cita
│   └── partials/
│       ├── header.ejs      # Cabecera reutilizable
│       └── footer.ejs      # Pie de página reutilizable
└── public/
    ├── css/style.css       # Estilos
    └── js/main.js          # JavaScript del navegador
```

---

## Rutas del servidor

| Método | Ruta | Descripción |
|---|---|---|
| GET | `/` | Lista todas las citas |
| GET | `/nueva` | Formulario para nueva cita |
| POST | `/guardar` | Guarda una nueva cita |
| GET | `/detalle/:id` | Detalle de una cita |
| POST | `/estado/:id` | Cambia el estado de una cita |
| POST | `/eliminar/:id` | Elimina una cita |

---

## Servicios disponibles

- Cambio de aceite
- Mantenimiento general
- Mantenimiento de motor
- Cambio de frenos
- Revisión de suspensión
- Cambio de llantas
- Lavado y engrase
- Diagnóstico eléctrico

---

## Autor

Proyecto universitario — Curso de JavaScript Web
