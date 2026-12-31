// Pedidos de prueba. minutesAgo es el tiempo desde que se hizo el pedido.
export const testOrders = [
  {
    id: 101,
    restaurantId: 1,
    table: 1,
    chef: 'chef@resttec.test',
    minutesAgo: 11,
    items: [
      { id: 1, qty: 2, name: 'Casado', minutes: 15, done: false },
      { id: 2, qty: 1, name: 'Gallo pinto', minutes: 10, done: false },
    ],
  },
  {
    id: 102,
    restaurantId: 1,
    table: 5,
    chef: 'chef2@resttec.test',
    minutesAgo: 28,
    items: [{ id: 1, qty: 1, name: 'Olla de carne', minutes: 25, done: false }],
  },
  {
    id: 104,
    restaurantId: 1,
    table: 3,
    chef: null,
    minutesAgo: 6,
    items: [{ id: 1, qty: 3, name: 'Arroz con pollo', minutes: 20, done: false }],
  },
  {
    id: 105,
    restaurantId: 1,
    table: 7,
    chef: null,
    minutesAgo: 2,
    items: [
      { id: 1, qty: 1, name: 'Sopa de mondongo', minutes: 20, done: false },
      { id: 2, qty: 1, name: 'Casado', minutes: 15, done: false },
    ],
  },
]
