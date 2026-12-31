import OrderList from '../../components/OrderList.jsx'
import { isActive, useRestaurantOrders } from '../../context/Orders.jsx'
import { useSession } from '../../context/Session.jsx'
import { users } from '../../data/users.js'

// Pedidos activos agrupados por chef y sin asignar
export default function Home() {
  const { orders } = useRestaurantOrders()
  const { user } = useSession()
  const active = orders.filter(isActive)
  const chefs = users.filter((u) => u.role === 'chef' && u.restaurantId === user.restaurantId)
  const groups = [
    ...chefs.map((chef) => ({ key: chef.email, title: chef.name, list: active.filter((o) => o.chef === chef.email) })),
    { key: 'none', title: 'Sin asignar', list: active.filter((o) => !o.chef) },
  ]

  return (
    <>
      <h1 className="mb-3">Pedidos activos</h1>
      {groups.map((group) => (
        <section key={group.key}>
          <h2 className="fs-4">
            {group.title} ({group.list.length})
          </h2>
          <OrderList orders={group.list} empty="Sin pedidos." />
        </section>
      ))}
    </>
  )
}
