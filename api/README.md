# API

Requiere .NET 10, SQL Server con los scripts de `database/sqlserver` y MongoDB con los datos de `database/mongodb`.

```powershell
cd RestTec.Api
dotnet run
```

Queda en `http://localhost:5065`.

| Método y ruta | Rol | Función |
|---|---|---|
| POST `/api/auth/login` | Todos los empleados | Devuelve el token |
| GET `/api/chef/pedidos` | chef | Pedidos activos de su restaurante |
| POST `/api/chef/pedidos/{num}/tomar` | chef | Asigna el pedido al chef |
| POST `/api/chef/pedidos/{num}/lineas/{linea}/completar` | chef | Confirma un plato |
| GET `/api/reportes/platos-vendidos` | gerente | Top 10 por unidades |
| GET `/api/reportes/platos-ganancia` | gerente | Top 10 por ganancia |
| GET `/api/reportes/platos-feedback` | gerente | Top 10 por calificación |
| GET `/api/reportes/clientes-ordenes` | gerente | Top 10 de clientes |

Las rutas protegidas usan el encabezado `Authorization: Bearer <token>`. Si no se define `Jwt:Key`, las sesiones vencen al reiniciar el API.
