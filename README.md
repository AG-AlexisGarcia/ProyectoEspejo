# DevTask — Proyecto Espejo (Fase 1, Fase 2 & Fase 3)

Aplicación web de gestión de tareas (*To-Do List*) con persistencia local (`localStorage`) y filtrado dinámico por estado, desarrollada en tres fases evolutivas para comparar el enfoque procedimental tradicional en JavaScript, la programación orientada a objetos con **TypeScript estricto** y una arquitectura declarativa basada en componentes con **Angular**.

---

## Funcionalidades principales

- **Creación de tareas:** Registro de tareas con título obligatorio y nivel de prioridad (`Alta`, `Media`, `Baja`).
- **Gestión de estado:** Marcado y desmarcado de tareas completadas mediante interacción directa en la interfaz.
- **Eliminación:** Borrado individual de tareas con actualización inmediata del estado y del almacenamiento.
- **Filtrado dinámico:** Visualización segmentada entre **Todas**, **Pendientes** y **Completadas**.
- **Persistencia local:** Sincronización automática con `localStorage` bajo la clave `devtask_tareas`.

---

## Arquitectura y Evolución del Proyecto

El desarrollo se divide en tres carpetas independientes que reflejan el salto técnico entre cada paradigma:

### Fase 1: JavaScript Procedimental (`devtask-fase1/`)
Implementación inicial basada en manipulación directa del DOM, variables globales y funciones sueltas en un único archivo (`app.js`), sin comprobación de tipos en tiempo de desarrollo.

```text
devtask-fase1/
├── index.html
└── app.js
```

### Fase 2: TypeScript Orientado a Objetos (`devtask-fase2/`)
Refactorización hacia un modelo orientado a objetos con tipado estricto (`Prioridad`, `Tarea`) encapsulado en la clase `TaskManager`. Se separan las definiciones de tipos y se compila a JavaScript, pero se mantiene la manipulación imperativa del DOM para el renderizado y la captura de eventos.

```text
devtask-fase2/
├── index.html
├── tsconfig.json
└── src/
    ├── interfaces/
    └── TaskManager.ts
```

### Fase 3: Arquitectura de Componentes en Angular (`devtask-fase3/`)
Migración a **Angular (Standalone Components)** eliminando por completo la manipulación manual del DOM (`document.getElementById`, `createElement`, `addEventListener`). La lógica de negocio y la persistencia se centralizan en un servicio inyectable y la interfaz se desacopla en componentes reutilizables con renderizado declarativo (`@if`, `@for`).

```text
devtask-fase3/
├── angular.json
├── package.json
├── tsconfig.json
└── src/
    ├── index.html
    ├── styles.css
    └── app/
        ├── app.ts
        ├── app.html
        ├── app.css
        ├── interfaces/
        │   └── tarea-interface.ts
        ├── services/
        │   └── task-manager.service.ts
        └── components/
            ├── task-form/
            ├── task-filter/
            └── task-item/
```

---

## Flujo de datos en Angular (Fase 3)

La aplicación sigue un flujo de datos unidireccional entre el componente raíz, sus componentes hijos y el servicio centralizado:

- **Estado centralizado (`TaskManagerService`):** Servicio *Singleton* (`providedIn: 'root'`) que encapsula el estado privado (`tareas` y `filtroActual`), gestiona el filtrado y sincroniza los cambios con `localStorage`. No contiene ninguna referencia al DOM.
- **Orquestación (`App`):** Inyecta `TaskManagerService` mediante el constructor y actúa como puente entre el servicio y la interfaz, exponiendo getters para la vista y manejando los eventos de los componentes hijos.
- **Comunicación padre → hijo (`@Input()`):**
  - `App` pasa cada objeto `Tarea` a `TaskItemComponent` mediante `[tarea]="tarea"` dentro de `@for (tarea of tareas; track tarea.id)`.
  - `App` pasa el filtro activo a `TaskFilterComponent` mediante `[filtroActivo]="filtroActual"` para resaltar el botón seleccionado.
- **Comunicación hijo → padre (`@Output()`):**
  - `TaskFormComponent` captura los datos del formulario con `[(ngModel)]` y emite `tareaCreada` al enviar el formulario.
  - `TaskFilterComponent` emite `filtroCambiado` con el filtro seleccionado al pulsar cualquiera de sus botones.
  - `TaskItem
