import { createContext, useContext, useEffect, useState } from 'react'
import { testOrders } from '../data/orders.js'
import { useSession } from './Session.jsx'

const OrdersContext = createContext(null)
const KEY = 'resttec-orders'

function loadOrders() {
  const saved = sessionStorage.getItem(KEY)
  if (saved) return JSON.parse(saved)
  return testOrders.map(({ minutesAgo, ...order }) => ({ ...order, placedAt: Date.now() - minutesAgo * 60000 }))
}

// Estado de los pedidos compartido entre las vistas
export function OrdersProvider({ children }) {
  const [orders, setOrders] = useState(loadOrders)

  useEffect(() => {
    sessionStorage.setItem(KEY, JSON.stringify(orders))
  }, [orders])

  function update(id, change) {
    setOrders((list) => list.map((order) => (order.id === id ? change(order) : order)))
  }

  function takeOrder(id, chef) {
    update(id, (order) => (order.chef ? order : { ...order, chef }))
  }

  function completeItem(id, itemId) {
    update(id, (order) => ({
      ...order,
      items: order.items.map((item) => (item.id === itemId ? { ...item, done: true } : item)),
    }))
  }

  const sorted = [...orders].sort((a, b) => a.placedAt - b.placedAt)

  return <OrdersContext.Provider value={{ orders: sorted, takeOrder, completeItem }}>{children}</OrdersContext.Provider>
}

export const useOrders = () => useContext(OrdersContext)

// Solo los pedidos del restaurante del usuario
export function useRestaurantOrders() {
  const context = useOrders()
  const { user } = useSession()
  return { ...context, orders: context.orders.filter((order) => order.restaurantId === user.restaurantId) }
}

export const isActive = (order) => order.items.some((item) => !item.done)

// Minutos que faltan para la hora estimada del plato (negativo si va tarde)
export const minutesLeft = (order, item, now) => Math.ceil((order.placedAt + item.minutes * 60000 - now) / 60000)
