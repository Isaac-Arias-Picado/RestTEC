# Base de datos en SQL Server

Requiere SQL Server 2019 o superior (la edición Express es suficiente).

Desde esta carpeta:

```powershell
sqlcmd -S .\SQLEXPRESS -E -C -b -f 65001 -i 01_esquema.sql
sqlcmd -S .\SQLEXPRESS -E -C -b -f 65001 -i 02_datos_prueba.sql
```

La opción `-f 65001` conserva las tildes.

Los scripts se ejecutan una sola vez. Para empezar de cero hay que borrar la base `RestTEC`.

## Datos de prueba

| Usuario | Contraseña |
|---|---|
| admin@resttec.test | admin123 |
| gerente@resttec.test | gerente123 |
| chef@resttec.test y chef2@resttec.test | chef123 |
| cliente1@resttec.test a cliente12@resttec.test | cliente123 |

Los demás empleados usan su nombre seguido de `123`. Las contraseñas se guardan con BCrypt.

Los nombres y descripciones de los seis platos predeterminados vienen del enunciado. Las calorías, tiempos, precios, costos, ingredientes adicionales, clientes y pedidos son inventados.

El feedback no está aquí porque se guarda en MongoDB.
