# Notas del modelo relacional

## Precio y costo de la línea

`Linea_Pedido` copia `precio_unitario` y `costo_unitario` del menú al crear el pedido. Así, un cambio posterior en el menú no altera las facturas ni la ganancia de pedidos anteriores.

## Datos que se calculan y no se guardan

- Hora estimada de fin de una línea: fecha y hora del pedido más el tiempo estimado de la línea.
- Monto total de una factura: suma de precio unitario por cantidad facturada de cada línea incluida.

## Reglas que las llaves no garantizan

- La factura y su pedido deben ser del mismo restaurante.
- Las líneas de una factura deben ser del pedido de esa factura.
- La cantidad facturada de una línea, sumando todas las facturas, no puede pasar la cantidad pedida.
- El gerente y el chef deben ser empleados de ese restaurante y tener ese rol.

## Llaves nulas y orden de inserción

`Restaurante.cod_gerente` es obligatorio, porque todo restaurante tiene gerente. `Empleado.cod_restaurante` permite nulo. Se crea primero el empleado sin restaurante, después el restaurante con su gerente y al final se asigna el restaurante al empleado.

## Feedback (MongoDB)

El enunciado pide guardar el feedback en MongoDB, por eso no es una tabla. Hay un documento por pedido.

```json
{
  "num_pedido": 1,
  "cedula_cliente": "100000000",
  "fecha_hora": "2027-01-01T12:00:00",
  "estrellas": 5,
  "comentario": "Texto del cliente"
}
```
