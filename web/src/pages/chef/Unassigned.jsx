import OrderList from '../../components/OrderList.jsx'
import { orders } from '../../data/orders.js'

export default function Unassigned() {
  return <OrderList title="Sin asignar" orders={orders.filter((order) => !order.chef)} />
}
