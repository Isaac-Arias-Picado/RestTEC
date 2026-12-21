# RestTEC

Sistema para gestionar restaurantes. Tendrá una aplicación web con vistas de administración, administrador de restaurante y chef, una app móvil para que los clientes hagan pedidos y un API REST.

## Curso

CE3101 Bases de Datos, Instituto Tecnológico de Costa Rica. Verano 2026-2027.

## Integrantes

- Araya Elizondo Raymond Janfreed
- Arias Picado Isaac Andrés
- Bolaños Porras Byron Josué
- López Brenes Esteban Mauricio

## Tecnologías previstas

| Parte | Tecnología |
|---|---|
| Web | React, Bootstrap, HTML5 y CSS3 |
| API | C# y .NET |
| Base de datos | SQL Server (Sprint 2) y PostgreSQL (Sprint 3) |
| Feedback de clientes | MongoDB |
| App móvil | Por definir, con SQLite como base local |
| Despliegue | IIS local (Sprint 2) y Azure (Sprint 3) |

## Estructura

Estructura planificada. Las carpetas se crean conforme avanza el proyecto.

```
RestTEC/
  api/              API REST
  web/              aplicación web
  movil/            app móvil
  database/         modelo relacional y scripts SQL
  docs/
    arquitectura/   diagramas y descripción de la arquitectura
    modelo/         modelo conceptual
    manuales/       manual de usuario, instalación y documentación técnica
    gestion/        plan de trabajo, minutas y bitácoras
  README.md
```

## Entregas

| Sprint | Fecha | Contenido |
|---|---|---|
| 1 | 04/01/2027 | Modelos de datos, vistas web y móvil, reportes en PDF con datos de prueba |
| 2 | 16/01/2027 | API, SQL Server, vistas conectadas y app móvil con sincronización |
| 3 | 30/01/2027 | PostgreSQL y despliegue en Azure |

## Flujo de trabajo

- `main`: versiones entregadas.
- `dev`: integración del trabajo.
- `feature/...`: una rama por tarea, creada desde `dev`. Se integra con un pull request hacia `dev`.
