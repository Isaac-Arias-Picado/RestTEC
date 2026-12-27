import { Col, Row } from 'react-bootstrap'
import OrderTicket from './OrderTicket.jsx'

export default function OrderList({ title, orders }) {
  return (
    <>
      <h1 className="mb-3">{title}</h1>
      <Row xs={1} md={2} lg={3}>
        {orders.map((order) => (
          <Col key={order.id}>
            <OrderTicket order={order} />
          </Col>
        ))}
      </Row>
    </>
  )
}
