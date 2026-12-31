import { clientStats, dishStats } from '../data/reports.js'

const money = (value) => `CRC ${value.toLocaleString('en-US')}`
const top10 = (list, compare) => [...list].sort(compare).slice(0, 10)
const profit = (dish) => (dish.price - dish.cost) * dish.units

export const reports = [
  {
    id: 'platos-vendidos',
    title: 'Top 10 de platos más vendidos',
    columns: ['Plato', 'Unidades vendidas'],
    rows: top10(dishStats, (a, b) => b.units - a.units).map((d) => [d.name, d.units]),
  },
  {
    id: 'platos-ganancia',
    title: 'Top 10 de platos con más ganancia',
    columns: ['Plato', 'Unidades vendidas', 'Ganancia'],
    rows: top10(dishStats, (a, b) => profit(b) - profit(a)).map((d) => [d.name, d.units, money(profit(d))]),
  },
  {
    id: 'platos-feedback',
    title: 'Top 10 de platos con mejor feedback',
    columns: ['Plato', 'Calificación promedio', 'Opiniones'],
    rows: top10(dishStats, (a, b) => b.rating - a.rating || b.reviews - a.reviews).map((d) => [
      d.name,
      d.rating.toFixed(1),
      d.reviews,
    ]),
  },
  {
    id: 'clientes-ordenes',
    title: 'Top 10 de clientes con más órdenes',
    columns: ['Cliente', 'Cédula', 'Órdenes'],
    rows: top10(clientStats, (a, b) => b.orders - a.orders).map((c) => [c.name, c.id, c.orders]),
  },
]
