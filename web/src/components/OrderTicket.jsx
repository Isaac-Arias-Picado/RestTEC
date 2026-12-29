export default function OrderTicket({ order }) {
  const late = order.minutesLeft < 0
  const state = late ? 'rt-ticket-late' : order.chef ? 'rt-ticket-cooking' : ''

  return (
    <article className={`rt-ticket ${state}`}>
      <div className="d-flex justify-content-between rt-display fs-4">
        <span>#{order.id} Mesa {order.table}</span>
        <span className="rt-ticket-time">
          {late ? `${-order.minutesLeft} min tarde` : `${order.minutesLeft} min`}
        </span>
      </div>
      <ul className="list-unstyled mb-0">
        {order.items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </article>
  )
}
