# Arquitectura inicial

## Componentes

```
Web (React + Bootstrap) --+
                          +-- HTTP/JSON -- API (ASP.NET Core) --+-- SQL Server / PostgreSQL
App móvil (SQLite local) -+                                     +-- MongoDB (feedback)
```

| Componente | Función |
|---|---|
| Web | Vistas de administración, administrador de restaurante y chef |
| App móvil | Pedidos, carrito, estado y feedback de los clientes |
| API | Reglas del sistema y acceso a los datos |
| Base relacional | Datos del sistema |
| MongoDB | Feedback de los clientes |

## Capas del API

1. Controladores: reciben las solicitudes.
2. Servicios: aplican las reglas del sistema.
3. Repositorios: leen y escriben en las bases de datos.

El cambio de SQL Server a PostgreSQL en el Sprint 3 afecta sobre todo a los repositorios.

## Decisiones

| Tema | Decisión |
|---|---|
| Acceso a datos | Entity Framework Core para la base relacional y el driver oficial para MongoDB (sujeto a confirmación) |
| Sesión y permisos | Token JWT con el rol del usuario. Cada cliente ve solo sus pedidos |
| Contraseñas | Se guardan con hash |
| Reportes PDF | Se generan en la web |
| Sin conexión | La app guarda el pedido en SQLite y lo sincroniza con el API |

## Por sprint

| Sprint | Alcance |
|---|---|
| 1 | Modelos de datos, vistas web y móvil, reportes PDF con datos de prueba |
| 2 | API, SQL Server, vistas conectadas y sincronización móvil, en localhost con IIS |
| 3 | PostgreSQL y despliegue en Azure |

## Pendientes

- Tecnología de la app móvil.
- Confirmar si se permite Entity Framework o se requiere SQL y procedimientos almacenados.
- Fórmula del tiempo estimado de preparación (ingredientes y pedidos del chef).
- Duración de la reserva de una mesa.
- Confirmar si los platos por defecto se pueden marcar como agotados.
