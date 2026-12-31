import OrderList from '../../components/OrderList.jsx'
import { isActive, useOrders } from '../../context/Orders.jsx'

export default function ActiveOrders() {
  const { orders } = useOrders()

  return (
    <>
      <h1 className="mb-3">Pedidos activos</h1>
      <OrderList orders={orders.filter(isActive)} empty="No hay pedidos activos." />
    </>
  )
}
