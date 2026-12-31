import { useState } from 'react'
import { Button, Col, Form, Row, Table } from 'react-bootstrap'
import { fullName, useData } from '../../context/Data.jsx'

const roles = { gerente: 'Gerente', chef: 'Chef' }

export default function Assignment() {
  const { employees, restaurants, saveEmployee } = useData()
  const [employeeId, setEmployeeId] = useState('')
  const [restaurantId, setRestaurantId] = useState('')

  // El administrador no pertenece a un restaurante
  const staff = employees.filter((e) => e.role !== 'admin')
  const free = staff.filter((e) => e.restaurantId === null)
  const assigned = staff.filter((e) => e.restaurantId !== null)

  function handleAssign(event) {
    event.preventDefault()
    const employee = employees.find((e) => e.id === Number(employeeId))
    saveEmployee({ ...employee, restaurantId: Number(restaurantId) })
    setEmployeeId('')
  }

  return (
    <>
      <h1 className="mb-3">Asignación de empleados</h1>

      <Form className="rt-panel mb-3" onSubmit={handleAssign}>
        <Row className="g-3 align-items-end">
          <Form.Group as={Col} md={5} controlId="employee">
            <Form.Label>Empleado sin asignar</Form.Label>
            <Form.Select value={employeeId} onChange={(e) => setEmployeeId(e.target.value)} required>
              <option value="">{free.length === 0 ? 'No hay empleados libres' : 'Seleccione'}</option>
              {free.map((e) => (
                <option key={e.id} value={e.id}>{fullName(e)} ({roles[e.role]})</option>
              ))}
            </Form.Select>
          </Form.Group>
          <Form.Group as={Col} md={5} controlId="restaurant">
            <Form.Label>Restaurante</Form.Label>
            <Form.Select value={restaurantId} onChange={(e) => setRestaurantId(e.target.value)} required>
              <option value="">Seleccione</option>
              {restaurants.map((r) => (
                <option key={r.id} value={r.id}>{r.name}</option>
              ))}
            </Form.Select>
          </Form.Group>
          <Col md={2}>
            <Button type="submit" className="w-100">Asignar</Button>
          </Col>
        </Row>
      </Form>

      <div className="rt-panel">
        {assigned.length === 0 ? (
          'No hay empleados asignados.'
        ) : (
          <Table responsive hover className="align-middle mb-0">
            <thead>
              <tr>
                <th>Empleado</th>
                <th>Rol</th>
                <th>Restaurante</th>
                <th><span className="visually-hidden">Acciones</span></th>
              </tr>
            </thead>
            <tbody>
              {assigned.map((e) => {
                const restaurant = restaurants.find((r) => r.id === e.restaurantId)
                return (
                  <tr key={e.id}>
                    <td className="fw-semibold">{fullName(e)}</td>
                    <td>{roles[e.role]}</td>
                    <td>{restaurant.name}</td>
                    <td className="text-end">
                      {/* El gerente a cargo se cambia desde Restaurantes */}
                      {restaurant.managerId === e.id ? (
                        <span className="text-secondary">Gerente a cargo</span>
                      ) : (
                        <Button
                          variant="outline-danger"
                          size="sm"
                          onClick={() => saveEmployee({ ...e, restaurantId: null })}
                        >
                          Desasignar
                        </Button>
                      )}
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </Table>
        )}
      </div>
    </>
  )
}
