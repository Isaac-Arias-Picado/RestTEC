import OrderList from '../../components/OrderList.jsx'
import { isActive, useRestaurantOrders } from '../../context/Orders.jsx'
import { useSession } from '../../context/Session.jsx'

export default function MyOrders() {
  const { orders, completeItem } = useRestaurantOrders()
  const { user } = useSession()
  const mine = orders.filter((order) => order.chef === user.email)
  const done = mine.filter((order) => !isActive(order))

  return (
    <>
      <h1 className="mb-3">Mis pedidos</h1>
      <OrderList orders={mine.filter(isActive)} onComplete={completeItem} empty="No tienes pedidos pendientes." />
      {done.length > 0 && (
        <>
          <h2 className="fs-4 mt-3">Completados</h2>
          <OrderList orders={done} />
        </>
      )}
    </>
  )
}
