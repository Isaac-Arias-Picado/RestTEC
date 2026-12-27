import OrderList from '../../components/OrderList.jsx'
import { orders } from '../../data/orders.js'

export default function MyOrders() {
  return <OrderList title="Mis pedidos" orders={orders.filter((order) => order.chef)} />
}
