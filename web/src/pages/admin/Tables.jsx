import { useState } from 'react'
import { Alert, Button, Col, Form, Modal, Row, Table } from 'react-bootstrap'
import { useData } from '../../context/Data.jsx'

const emptyTable = { number: '', capacity: '', availableFrom: '', availableTo: '' }

export default function Tables() {
  const { restaurants, tables, saveTable, deleteTable } = useData()
  const [restaurantId, setRestaurantId] = useState(restaurants[0]?.id)
  const [editing, setEditing] = useState(null)
  const [deleting, setDeleting] = useState(null)

  // Mesas del restaurante elegido, ordenadas por número
  const visible = tables.filter((t) => t.restaurantId === restaurantId).sort((a, b) => a.number - b.number)

  function handleSave(table) {
    saveTable(table, editing)
    setEditing(null)
  }

  function handleDelete() {
    deleteTable(deleting)
    setDeleting(null)
  }

  if (restaurants.length === 0) {
    return (
      <>
        <h1 className="mb-3">Mesas</h1>
        <div className="rt-panel">Primero cree un restaurante.</div>
      </>
    )
  }

  return (
    <>
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h1 className="mb-0">Mesas</h1>
        <Button onClick={() => setEditing({ ...emptyTable, restaurantId })}>Crear mesa</Button>
      </div>

      <Form.Group className="rt-panel mb-3" controlId="restaurant">
        <Form.Label>Restaurante</Form.Label>
        <Form.Select value={restaurantId} onChange={(e) => setRestaurantId(Number(e.target.value))}>
          {restaurants.map((r) => (
            <option key={r.id} value={r.id}>{r.name}</option>
          ))}
        </Form.Select>
      </Form.Group>

      <div className="rt-panel">
        {visible.length === 0 ? (
          'Este restaurante no tiene mesas.'
        ) : (
          <Table responsive hover className="align-middle mb-0">
            <thead>
              <tr>
                <th>Mesa</th>
                <th className="text-end">Capacidad</th>
                <th>Periodo disponible</th>
                <th><span className="visually-hidden">Acciones</span></th>
              </tr>
            </thead>
            <tbody>
              {visible.map((t) => (
                <tr key={t.number}>
                  <td className="fw-semibold">{t.number}</td>
                  <td className="text-end">{t.capacity}</td>
                  <td>{t.availableFrom} a {t.availableTo}</td>
                  <td className="text-end text-nowrap">
                    <Button variant="outline-secondary" size="sm" className="me-2" onClick={() => setEditing(t)}>
                      Editar
                    </Button>
                    <Button variant="outline-danger" size="sm" onClick={() => setDeleting(t)}>
                      Eliminar
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </Table>
        )}
      </div>

      {editing && <TableForm initial={editing} onSave={handleSave} onClose={() => setEditing(null)} />}

      {deleting && (
        <Modal show centered onHide={() => setDeleting(null)}>
          <Modal.Header closeButton closeLabel="Cerrar">
            <Modal.Title as="h2" className="fs-4">Eliminar mesa</Modal.Title>
          </Modal.Header>
          <Modal.Body>¿Eliminar la <strong>mesa {deleting.number}</strong>?</Modal.Body>
          <Modal.Footer>
            <Button variant="outline-secondary" onClick={() => setDeleting(null)}>Cancelar</Button>
            <Button variant="danger" onClick={handleDelete}>Eliminar</Button>
          </Modal.Footer>
        </Modal>
      )}
    </>
  )
}

function TableForm({ initial, onSave, onClose }) {
  const { tables } = useData()
  const [form, setForm] = useState(initial)
  const [error, setError] = useState('')

  function handleSubmit(event) {
    event.preventDefault()
    const number = Number(form.number)

    // El número es único dentro del restaurante
    if (tables.some((t) => t !== initial && t.restaurantId === form.restaurantId && t.number === number)) {
      setError('Ya hay una mesa con ese número en este restaurante.')
      return
    }

    // Las horas HH:mm se pueden comparar como texto
    if (form.availableFrom >= form.availableTo) {
      setError('La hora final debe ser posterior a la inicial.')
      return
    }

    onSave({ ...form, number, capacity: Number(form.capacity) })
  }

  // Propiedades que comparten todos los campos
  const field = (key) => ({
    value: form[key],
    onChange: (e) => setForm({ ...form, [key]: e.target.value }),
    required: true,
  })

  return (
    <Modal show centered onHide={onClose}>
      <Form onSubmit={handleSubmit}>
        <Modal.Header closeButton closeLabel="Cerrar">
          <Modal.Title as="h2" className="fs-4">{initial.number ? 'Editar mesa' : 'Crear mesa'}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Row>
            <Form.Group as={Col} xs={6} className="mb-3" controlId="number">
              <Form.Label>Número</Form.Label>
              <Form.Control type="number" min="1" {...field('number')} />
            </Form.Group>
            <Form.Group as={Col} xs={6} className="mb-3" controlId="capacity">
              <Form.Label>Capacidad (personas)</Form.Label>
              <Form.Control type="number" min="1" {...field('capacity')} />
            </Form.Group>
            <Form.Group as={Col} xs={6} className="mb-3" controlId="availableFrom">
              <Form.Label>Disponible desde</Form.Label>
              <Form.Control type="time" {...field('availableFrom')} />
            </Form.Group>
            <Form.Group as={Col} xs={6} className="mb-3" controlId="availableTo">
              <Form.Label>Disponible hasta</Form.Label>
              <Form.Control type="time" {...field('availableTo')} />
            </Form.Group>
          </Row>

          {error && <Alert variant="danger" className="mb-0">{error}</Alert>}
        </Modal.Body>
        <Modal.Footer>
          <Button variant="outline-secondary" onClick={onClose}>Cancelar</Button>
          <Button type="submit">Guardar</Button>
        </Modal.Footer>
      </Form>
    </Modal>
  )
}
