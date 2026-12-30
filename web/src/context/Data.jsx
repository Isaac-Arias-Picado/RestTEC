import { createContext, useContext, useState } from 'react'
import { employees as initialEmployees } from '../data/employees.js'
import { restaurants as initialRestaurants } from '../data/restaurants.js'
import { tables as initialTables } from '../data/tables.js'

const DataContext = createContext(null)

// Datos compartidos entre las vistas. Se reinician al recargar la página.
// En el Sprint 2 estas funciones llaman al API.
export function DataProvider({ children }) {
  const [restaurants, setRestaurants] = useState(initialRestaurants)
  const [employees, setEmployees] = useState(initialEmployees)
  const [tables, setTables] = useState(initialTables)

  // Crea el restaurante si no trae id; si lo trae, lo edita
  function saveRestaurant(data) {
    const previous = restaurants.find((r) => r.id === data.id)
    const saved = previous ? data : { ...data, id: Math.max(0, ...restaurants.map((r) => r.id)) + 1 }

    setRestaurants(previous ? restaurants.map((r) => (r.id === saved.id ? saved : r)) : [...restaurants, saved])

    // El gerente nuevo queda asignado al restaurante y el anterior queda libre
    setEmployees(
      employees.map((e) => {
        if (e.id === saved.managerId) return { ...e, restaurantId: saved.id }
        if (e.id === previous?.managerId) return { ...e, restaurantId: null }
        return e
      }),
    )
  }

  // Al eliminar, sus empleados quedan sin asignar y sus mesas se eliminan
  function deleteRestaurant(id) {
    setRestaurants(restaurants.filter((r) => r.id !== id))
    setEmployees(employees.map((e) => (e.restaurantId === id ? { ...e, restaurantId: null } : e)))
    setTables(tables.filter((t) => t.restaurantId !== id))
  }

  // Crea el empleado si no trae id; si lo trae, lo edita
  function saveEmployee(data) {
    if (data.id) {
      setEmployees(employees.map((e) => (e.id === data.id ? data : e)))
    } else {
      setEmployees([...employees, { ...data, id: Math.max(0, ...employees.map((e) => e.id)) + 1 }])
    }
  }

  function deleteEmployee(id) {
    setEmployees(employees.filter((e) => e.id !== id))
  }

  // previous es la mesa antes de editarla; si es nueva, no está en la lista y se agrega
  function saveTable(data, previous) {
    setTables(tables.includes(previous) ? tables.map((t) => (t === previous ? data : t)) : [...tables, data])
  }

  function deleteTable(table) {
    setTables(tables.filter((t) => t !== table))
  }

  return (
    <DataContext.Provider
      value={{
        restaurants,
        employees,
        tables,
        saveRestaurant,
        deleteRestaurant,
        saveEmployee,
        deleteEmployee,
        saveTable,
        deleteTable,
      }}
    >
      {children}
    </DataContext.Provider>
  )
}

export const useData = () => useContext(DataContext)

export const fullName = (employee) => `${employee.name} ${employee.lastName1} ${employee.lastName2}`
