// Mesas de prueba. El número se repite entre restaurantes: la llave es restaurantId + number.
// availableFrom y availableTo son el periodo disponible de cada mesa (HH:mm).
export const tables = [
  { restaurantId: 1, number: 1, capacity: 2, availableFrom: '11:00', availableTo: '21:00' },
  { restaurantId: 1, number: 2, capacity: 2, availableFrom: '11:00', availableTo: '21:00' },
  { restaurantId: 1, number: 3, capacity: 4, availableFrom: '11:00', availableTo: '21:00' },
  { restaurantId: 1, number: 4, capacity: 4, availableFrom: '11:00', availableTo: '15:00' },
  { restaurantId: 1, number: 5, capacity: 4, availableFrom: '11:00', availableTo: '21:00' },
  { restaurantId: 1, number: 6, capacity: 6, availableFrom: '17:00', availableTo: '21:00' },
  { restaurantId: 1, number: 7, capacity: 6, availableFrom: '11:00', availableTo: '21:00' },
  { restaurantId: 2, number: 1, capacity: 4, availableFrom: '10:00', availableTo: '22:00' },
  { restaurantId: 2, number: 2, capacity: 4, availableFrom: '10:00', availableTo: '22:00' },
  { restaurantId: 2, number: 3, capacity: 6, availableFrom: '10:00', availableTo: '16:00' },
  { restaurantId: 2, number: 4, capacity: 6, availableFrom: '10:00', availableTo: '22:00' },
  { restaurantId: 3, number: 1, capacity: 4, availableFrom: '07:00', availableTo: '19:00' },
  { restaurantId: 3, number: 2, capacity: 4, availableFrom: '07:00', availableTo: '19:00' },
  { restaurantId: 3, number: 3, capacity: 8, availableFrom: '11:00', availableTo: '19:00' },
]
