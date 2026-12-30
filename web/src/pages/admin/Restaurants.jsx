import { useState } from 'react'
import { Button, Col, Form, InputGroup, Modal, Row, Table } from 'react-bootstrap'
import LocationFields from '../../components/LocationFields.jsx'
import { fullName, useData } from '../../context/Data.jsx'

const emptyRestaurant = {
  name: '',
  capacity: '',
  province: '',
  canton: '',
  district: '',
  managerId: '',
  phones: [''],
}

export default function Restaurants() {
  const { restaurants, employees, saveRestaurant, deleteRestaurant } = useData()
  const [editing, setEditing] = useState(null)
  const [deleting, setDeleting] = useState(null)

  function managerName(id) {
    const manager = employees.find((e) => e.id === id)
    return manager ? fullName(manager) : 'Sin gerente'
  }

  function handleSave(restaurant) {
    saveRestaurant(restaurant)
    setEditing(null)
  }

  function handleDelete() {
    deleteRestaurant(deleting.id)
    setDeleting(null)
  }

  return (
    <>
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h1 className="mb-0">Restaurantes</h1>
        <Button onClick={() => setEditing(emptyRestaurant)}>Crear restaurante</Button>
      </div>

      <div className="rt-panel">
        {restaurants.length === 0 ? (
          'No hay restaurantes registrados.'
        ) : (
          <Table responsive hover className="align-middle mb-0">
            <thead>
              <tr>
                <th>Nombre</th>
                <th>Ubicación</th>
                <th className="text-end">Capacidad</th>
                <th>Gerente</th>
                <th>Teléfonos</th>
                <th><span className="visually-hidden">Acciones</span></th>
              </tr>
            </thead>
            <tbody>
              {restaurants.map((r) => (
                <tr key={r.id}>
                  <td className="fw-semibold">{r.name}</td>
                  <td>{r.district}, {r.canton}, {r.province}</td>
                  <td className="text-end">{r.capacity}</td>
                  <td>{managerName(r.managerId)}</td>
                  <td>
                    {r.phones.map((phone) => (
                      <div key={phone} className="text-nowrap">{phone}</div>
                    ))}
                  </td>
                  <td className="text-end text-nowrap">
                    <Button variant="outline-secondary" size="sm" className="me-2" onClick={() => setEditing(r)}>
                      Editar
                    </Button>
                    <Button variant="outline-danger" size="sm" onClick={() => setDeleting(r)}>
                      Eliminar
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </Table>
        )}
      </div>

      {editing && <RestaurantForm initial={editing} onSave={handleSave} onClose={() => setEditing(null)} />}

      {deleting && (
        <Modal show centered onHide={() => setDeleting(null)}>
          <Modal.Header closeButton closeLabel="Cerrar">
            <Modal.Title as="h2" className="fs-4">Eliminar restaurante</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            ¿Eliminar <strong>{deleting.name}</strong>? Sus mesas también se eliminan y sus empleados quedan sin asignar.
          </Modal.Body>
          <Modal.Footer>
            <Button variant="outline-secondary" onClick={() => setDeleting(null)}>Cancelar</Button>
            <Button variant="danger" onClick={handleDelete}>Eliminar</Button>
          </Modal.Footer>
        </Modal>
      )}
    </>
  )
}

function RestaurantForm({ initial, onSave, onClose }) {
  const { employees } = useData()
  const [form, setForm] = useState(initial)

  // Gerentes sin restaurante o que ya están en este
  const managers = employees.filter(
    (e) => e.role === 'gerente' && (e.restaurantId === null || e.restaurantId === initial.id),
  )

  function update(changes) {
    setForm({ ...form, ...changes })
  }

  function updatePhone(index, phone) {
    update({ phones: form.phones.map((p, i) => (i === index ? phone : p)) })
  }

  function handleSubmit(event) {
    event.preventDefault()
    onSave({
      ...form,
      name: form.name.trim(),
      capacity: Number(form.capacity),
      managerId: Number(form.managerId),
      phones: [...new Set(form.phones)],
    })
  }

  return (
    <Modal show centered size="lg" onHide={onClose}>
      <Form onSubmit={handleSubmit}>
        <Modal.Header closeButton closeLabel="Cerrar">
          <Modal.Title as="h2" className="fs-4">
            {initial.id ? 'Editar restaurante' : 'Crear restaurante'}
          </Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Row>
            <Form.Group as={Col} md={8} className="mb-3" controlId="name">
              <Form.Label>Nombre</Form.Label>
              <Form.Control
                value={form.name}
                onChange={(e) => update({ name: e.target.value })}
                pattern=".*\S.*"
                title="Escriba un nombre"
                required
              />
            </Form.Group>
            <Form.Group as={Col} md={4} className="mb-3" controlId="capacity">
              <Form.Label>Capacidad (personas)</Form.Label>
              <Form.Control
                type="number"
                min="1"
                value={form.capacity}
                onChange={(e) => update({ capacity: e.target.value })}
                required
              />
            </Form.Group>
          </Row>

          <LocationFields value={form} onChange={update} />

          <Form.Group className="mb-3" controlId="manager">
            <Form.Label>Gerente</Form.Label>
            <Form.Select value={form.managerId} onChange={(e) => update({ managerId: e.target.value })} required>
              <option value="">Seleccione</option>
              {managers.map((m) => (
                <option key={m.id} value={m.id}>{fullName(m)}</option>
              ))}
            </Form.Select>
            {managers.length === 0 && (
              <Form.Text>No hay gerentes libres. Cree uno en Empleados.</Form.Text>
            )}
          </Form.Group>

          <Form.Label as="div">Teléfonos</Form.Label>
          {form.phones.map((phone, index) => (
            <InputGroup key={index} className="mb-2">
              <Form.Control
                type="tel"
                aria-label={`Teléfono ${index + 1}`}
                placeholder="2222-2222"
                pattern="[0-9]{4}-[0-9]{4}"
                title="Use el formato 2222-2222"
                value={phone}
                onChange={(e) => updatePhone(index, e.target.value)}
                required
              />
              {form.phones.length > 1 && (
                <Button
                  variant="outline-secondary"
                  onClick={() => update({ phones: form.phones.filter((_, i) => i !== index) })}
                >
                  Quitar
                </Button>
              )}
            </InputGroup>
          ))}
          <Button variant="outline-secondary" size="sm" onClick={() => update({ phones: [...form.phones, ''] })}>
            Agregar teléfono
          </Button>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="outline-secondary" onClick={onClose}>Cancelar</Button>
          <Button type="submit">Guardar</Button>
        </Modal.Footer>
      </Form>
    </Modal>
  )
}
