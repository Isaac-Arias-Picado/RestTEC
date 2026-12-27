import OrderList from '../../components/OrderList.jsx'
import { orders } from '../../data/orders.js'

export default function ActiveOrders() {
  return <OrderList title="Pedidos activos" orders={orders} />
}
