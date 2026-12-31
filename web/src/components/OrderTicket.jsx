import { Button } from 'react-bootstrap'
import { isActive, minutesLeft } from '../context/Orders.jsx'

const timeText = (minutes) => (minutes < 0 ? `${-minutes} min tarde` : `${minutes} min`)

export default function OrderTicket({ order, now, onComplete, children }) {
  const pending = order.items.filter((item) => !item.done)
  const left = isActive(order) ? Math.max(...pending.map((item) => minutesLeft(order, item, now))) : null
  const late = left !== null && left < 0
  const state = late ? 'rt-ticket-late' : order.chef ? 'rt-ticket-cooking' : ''

  return (
    <article className={`rt-ticket ${state}`}>
      <div className="d-flex justify-content-between rt-display fs-4">
        <span>
          #{order.id} Mesa {order.table}
        </span>
        <span className="rt-ticket-time">{left === null ? 'Listo' : timeText(left)}</span>
      </div>
      <ul className="list-unstyled mb-0">
        {order.items.map((item) => {
          const remaining = minutesLeft(order, item, now)
          return (
            <li key={item.id} className="d-flex justify-content-between align-items-center gap-2 py-1">
              <span>
                {item.qty} {item.name}
              </span>
              <span className="d-flex align-items-center gap-2">
                <small className={!item.done && remaining < 0 ? 'rt-item-late' : 'text-muted'}>
                  {item.done ? 'Completado' : timeText(remaining)}
                </small>
                {onComplete && !item.done && (
                  <Button
                    size="sm"
                    variant={remaining <= 0 ? 'primary' : 'outline-secondary'}
                    onClick={() => onComplete(order.id, item.id)}
                  >
                    Completar
                  </Button>
                )}
              </span>
            </li>
          )
        })}
      </ul>
      {children}
    </article>
  )
}
