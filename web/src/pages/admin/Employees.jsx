import { useState } from 'react'
import { Alert, Button, Col, Form, InputGroup, Modal, Row, Table } from 'react-bootstrap'
import LocationFields from '../../components/LocationFields.jsx'
import { fullName, useData } from '../../context/Data.jsx'

const roles = { admin: 'Administrador', gerente: 'Gerente', chef: 'Chef' }

const emptyEmployee = {
  name: '',
  lastName1: '',
  lastName2: '',
  birthDate: '',
  province: '',
  canton: '',
  district: '',
  salary: '',
  role: '',
  email: '',
  password: '',
  restaurantId: null,
  phones: [''],
}

// Indica si el empleado es el único administrador
const isOnlyAdmin = (employees, employee) =>
  employee?.role === 'admin' && employees.filter((e) => e.role === 'admin').length === 1

export default function Employees() {
  const { employees, restaurants, saveEmployee, deleteEmployee } = useData()
  const [editing, setEditing] = useState(null)
  const [deleting, setDeleting] = useState(null)

  // Restaurante del que es gerente, si tiene
  const managed = restaurants.find((r) => r.managerId === deleting?.id)
  const onlyAdmin = isOnlyAdmin(employees, deleting)

  function handleSave(employee) {
    saveEmployee(employee)
    setEditing(null)
  }

  function handleDelete() {
    deleteEmployee(deleting.id)
    setDeleting(null)
  }

  return (
    <>
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h1 className="mb-0">Empleados</h1>
        <Button onClick={() => setEditing(emptyEmployee)}>Crear empleado</Button>
      </div>

      <div className="rt-panel">
        {employees.length === 0 ? (
          'No hay empleados registrados.'
        ) : (
          <Table responsive hover className="align-middle mb-0">
            <thead>
              <tr>
                <th>Nombre</th>
                <th>Rol</th>
                <th>Correo</th>
                <th>Teléfonos</th>
                <th>Nacimiento</th>
                <th>Residencia</th>
                <th className="text-end">Salario</th>
                <th><span className="visually-hidden">Acciones</span></th>
              </tr>
            </thead>
            <tbody>
              {employees.map((e) => (
                <tr key={e.id}>
                  <td className="fw-semibold">{fullName(e)}</td>
                  <td>{roles[e.role]}</td>
                  <td>{e.email}</td>
                  <td>
                    {e.phones.map((phone) => (
                      <div key={phone} className="text-nowrap">{phone}</div>
                    ))}
                  </td>
                  <td>{e.birthDate.split('-').reverse().join('/')}</td>
                  <td>{e.district}, {e.canton}, {e.province}</td>
                  <td className="text-end text-nowrap">₡{e.salary.toLocaleString('es-CR')}</td>
                  <td className="text-end text-nowrap">
                    <Button variant="outline-secondary" size="sm" className="me-2" onClick={() => setEditing(e)}>
                      Editar
                    </Button>
                    <Button variant="outline-danger" size="sm" onClick={() => setDeleting(e)}>
                      Eliminar
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </Table>
        )}
      </div>

      {editing && <EmployeeForm initial={editing} onSave={handleSave} onClose={() => setEditing(null)} />}

      {deleting && (
        <Modal show centered onHide={() => setDeleting(null)}>
          <Modal.Header closeButton closeLabel="Cerrar">
            <Modal.Title as="h2" className="fs-4">Eliminar empleado</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            {managed ? (
              <>No se puede eliminar: es gerente de <strong>{managed.name}</strong>. Primero cambie el gerente.</>
            ) : onlyAdmin ? (
              'No se puede eliminar: es el único administrador.'
            ) : (
              <>¿Eliminar a <strong>{fullName(deleting)}</strong>?</>
            )}
          </Modal.Body>
          <Modal.Footer>
            <Button variant="outline-secondary" onClick={() => setDeleting(null)}>Cancelar</Button>
            <Button variant="danger" onClick={handleDelete} disabled={Boolean(managed) || onlyAdmin}>Eliminar</Button>
          </Modal.Footer>
        </Modal>
      )}
    </>
  )
}

function EmployeeForm({ initial, onSave, onClose }) {
  const { employees, restaurants } = useData()
  const [form, setForm] = useState(initial)
  const [error, setError] = useState(false)

  const isManager = restaurants.some((r) => r.managerId === initial.id)
  const onlyAdmin = isOnlyAdmin(employees, initial)

  function update(changes) {
    setForm({ ...form, ...changes })
  }

  function updatePhone(index, phone) {
    update({ phones: form.phones.map((p, i) => (i === index ? phone : p)) })
  }

  function handleSubmit(event) {
    event.preventDefault()
    const email = form.email.toLowerCase()

    // El correo es único
    if (employees.some((e) => e.id !== form.id && e.email.toLowerCase() === email)) {
      setError(true)
      return
    }

    onSave({
      ...form,
      name: form.name.trim(),
      lastName1: form.lastName1.trim(),
      lastName2: form.lastName2.trim(),
      salary: Number(form.salary),
      email,
      // El administrador no pertenece a un restaurante
      restaurantId: form.role === 'admin' ? null : form.restaurantId,
      // Set quita los teléfonos repetidos
      phones: [...new Set(form.phones)],
    })
  }

  // Propiedades que comparten todos los campos de texto
  const field = (key) => ({ value: form[key], onChange: (e) => update({ [key]: e.target.value }), required: true })
  const notBlank = { pattern: '.*\\S.*', title: 'No lo deje en blanco' }

  return (
    <Modal show centered size="lg" onHide={onClose}>
      <Form onSubmit={handleSubmit}>
        <Modal.Header closeButton closeLabel="Cerrar">
          <Modal.Title as="h2" className="fs-4">{initial.id ? 'Editar empleado' : 'Crear empleado'}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Row>
            <Form.Group as={Col} md={4} className="mb-3" controlId="name">
              <Form.Label>Nombre</Form.Label>
              <Form.Control {...field('name')} {...notBlank} />
            </Form.Group>
            <Form.Group as={Col} md={4} className="mb-3" controlId="lastName1">
              <Form.Label>Primer apellido</Form.Label>
              <Form.Control {...field('lastName1')} {...notBlank} />
            </Form.Group>
            <Form.Group as={Col} md={4} className="mb-3" controlId="lastName2">
              <Form.Label>Segundo apellido</Form.Label>
              <Form.Control {...field('lastName2')} {...notBlank} />
            </Form.Group>
          </Row>

          <LocationFields value={form} onChange={update} />

          <Row>
            <Form.Group as={Col} md={4} className="mb-3" controlId="birthDate">
              <Form.Label>Fecha de nacimiento</Form.Label>
              <Form.Control type="date" max={new Date().toLocaleDateString('en-CA')} {...field('birthDate')} />
            </Form.Group>
            <Form.Group as={Col} md={4} className="mb-3" controlId="salary">
              <Form.Label>Salario (colones)</Form.Label>
              <Form.Control type="number" min="1" {...field('salary')} />
            </Form.Group>
            <Form.Group as={Col} md={4} className="mb-3" controlId="role">
              <Form.Label>Rol</Form.Label>
              <Form.Select {...field('role')} disabled={isManager || onlyAdmin}>
                <option value="">Seleccione</option>
                {Object.entries(roles).map(([value, label]) => (
                  <option key={value} value={value}>{label}</option>
                ))}
              </Form.Select>
              {isManager && <Form.Text>Tiene un restaurante a cargo.</Form.Text>}
              {onlyAdmin && <Form.Text>Es el único administrador.</Form.Text>}
            </Form.Group>
          </Row>

          <Row>
            <Form.Group as={Col} md={6} className="mb-3" controlId="email">
              <Form.Label>Correo</Form.Label>
              <Form.Control type="email" {...field('email')} />
            </Form.Group>
            <Form.Group as={Col} md={6} className="mb-3" controlId="password">
              <Form.Label>Contraseña</Form.Label>
              <Form.Control type="password" autoComplete="new-password" {...field('password')} />
            </Form.Group>
          </Row>

          <Form.Label as="div">Teléfonos</Form.Label>
          {form.phones.map((phone, index) => (
            <InputGroup key={index} className="mb-2">
              <Form.Control
                type="tel"
                aria-label={`Teléfono ${index + 1}`}
                placeholder="8888-8888"
                pattern="[0-9]{4}-[0-9]{4}"
                title="Use el formato 8888-8888"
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

          {error && <Alert variant="danger" className="mt-3 mb-0">Ya hay un empleado con ese correo.</Alert>}
        </Modal.Body>
        <Modal.Footer>
          <Button variant="outline-secondary" onClick={onClose}>Cancelar</Button>
          <Button type="submit">Guardar</Button>
        </Modal.Footer>
      </Form>
    </Modal>
  )
}
