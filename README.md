# Steven Calderon — Reto TATA Angular

Interfaz web para gestión de productos financieros: listado, búsqueda, creación, edición y eliminación con validaciones y paginación.

**Stack:** Angular 17 · TypeScript · SCSS · Jest

---

## Requisitos

- Node.js 18+

---

## Instalación y ejecución

```bash
npm install
npm start
```

Abrir `http://localhost:4200`.

---

## Funcionalidades

| Área | Descripción |
|------|-------------|
| Listado | Tabla con paginación (5, 10, 20 registros por página) |
| Búsqueda | Filtrado por nombre y descripción |
| Alta | Formulario con validaciones y verificación de ID existente |
| Edición | Mismo formulario en modo edición |
| Baja | Eliminación con modal de confirmación |
| Tests | Pruebas unitarias (Jest), cobertura >70% |

---

## Validaciones del formulario

- **ID**: obligatorio, 3–10 caracteres, sin duplicados.
- **Nombre**: obligatorio, 5–100 caracteres.
- **Descripción**: obligatoria, 10–200 caracteres.
- **Logo**: obligatorio, texto (puede ser URL o texto libre).
- **Fecha liberación**: obligatoria, mayor o igual a la fecha actual.
- **Fecha revisión**: obligatoria, calculada automáticamente (1 año después de liberación).

---

## Estructura del proyecto

```
src/app/
├── core/           # Servicios (API), interceptors
├── features/       # Módulos por funcionalidad
│   └── products/   # Productos: listado, formulario, rutas
└── shared/         # Componentes reutilizables, constantes, utilidades
```
