import { Button } from 'react-bootstrap'
import OrderList from '../../components/OrderList.jsx'
import { isActive, useRestaurantOrders } from '../../context/Orders.jsx'
import { useSession } from '../../context/Session.jsx'

export default function Unassigned() {
  const { orders, takeOrder } = useRestaurantOrders()
  const { user } = useSession()

  return (
    <>
      <h1 className="mb-3">Sin asignar</h1>
      <OrderList
        orders={orders.filter((order) => !order.chef && isActive(order))}
        empty="No hay pedidos sin asignar."
        renderAction={(order) => (
          <Button className="w-100 mt-2" onClick={() => takeOrder(order.id, user.email)}>
            Tomar pedido
          </Button>
        )}
      />
    </>
  )
}
