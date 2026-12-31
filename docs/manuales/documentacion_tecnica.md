# Documentación técnica

## Vista del chef

### Métodos

| Método | Archivo | Descripción |
|---|---|---|
| `takeOrder(id, chef)` | `context/Orders.jsx` | Asigna el pedido al chef si nadie lo ha tomado |
| `completeItem(id, itemId)` | `context/Orders.jsx` | Marca un plato como completado |
| `isActive(order)` | `context/Orders.jsx` | Indica si el pedido tiene platos pendientes |
| `minutesLeft(order, item, now)` | `context/Orders.jsx` | Calcula los minutos que faltan para un plato |
| `useNow(interval)` | `hooks/useNow.js` | Actualiza la hora para refrescar los tiempos |

### Estructuras de datos

Un pedido tiene `id`, `restaurantId`, `table`, `chef`, `placedAt` y una lista `items`. Cada elemento de la lista tiene `id`, `qty`, `name`, `minutes` y `done`.

Las vistas comparten la lista de pedidos por medio de un contexto de React. La lista se guarda en `sessionStorage` para conservar los cambios al recargar.

### Algoritmos

El tiempo restante de un plato es la hora del pedido más el tiempo estimado menos la hora actual, redondeado hacia arriba en minutos. Un valor negativo indica atraso. El tiempo del pedido es el mayor entre sus platos pendientes.

Los pedidos se ordenan por la hora en que se solicitaron.

## Reportes

### Métodos

| Método | Archivo | Descripción |
|---|---|---|
| `top10(list, compare)` | `reports/definitions.js` | Ordena una copia de la lista y toma los primeros diez |
| `buildPdf(report)` | `reports/pdf.js` | Construye el PDF con jsPDF y jspdf-autotable |
| `downloadPdf(report)` | `reports/pdf.js` | Descarga el PDF |

### Algoritmos

La ganancia de un plato es (precio - costo) por unidades vendidas. Los platos con la misma calificación se ordenan por cantidad de opiniones.

La librería de PDF se carga hasta que se pide una descarga.

## Modelo de datos

`Linea_Pedido` guarda el precio y el costo unitarios del momento del pedido, para que los cambios en el menú no alteren pedidos anteriores.

## Problemas conocidos

- Los pedidos y reportes usan datos de prueba. Se conectan al API en el Sprint 2.
- El tiempo estimado de cada plato es un dato de prueba. Falta definir la fórmula.
