import { Col, Row } from 'react-bootstrap'
import { useNow } from '../hooks/useNow.js'
import OrderTicket from './OrderTicket.jsx'

export default function OrderList({ orders, empty, onComplete, renderAction }) {
  const now = useNow()

  if (!orders.length) return <div className="rt-panel mb-3">{empty}</div>

  return (
    <Row xs={1} md={2} lg={3}>
      {orders.map((order) => (
        <Col key={order.id}>
          <OrderTicket order={order} now={now} onComplete={onComplete}>
            {renderAction?.(order)}
          </OrderTicket>
        </Col>
      ))}
    </Row>
  )
}
