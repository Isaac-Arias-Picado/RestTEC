import { Navigate, Route, Routes } from 'react-router-dom'
import Layout from './components/Layout.jsx'
import ProtectedRoute from './components/ProtectedRoute.jsx'
import Login from './pages/Login.jsx'
import Restaurants from './pages/admin/Restaurants.jsx'
import Employees from './pages/admin/Employees.jsx'
import Assignment from './pages/admin/Assignment.jsx'
import Tables from './pages/admin/Tables.jsx'
import ActiveOrders from './pages/gerente/ActiveOrders.jsx'
import Dishes from './pages/gerente/Dishes.jsx'
import RestaurantMenu from './pages/gerente/RestaurantMenu.jsx'
import Invoice from './pages/gerente/Invoice.jsx'
import Reports from './pages/gerente/Reports.jsx'
import ChefHome from './pages/chef/Home.jsx'
import Unassigned from './pages/chef/Unassigned.jsx'
import MyOrders from './pages/chef/MyOrders.jsx'

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />

      <Route element={<ProtectedRoute role="admin" />}>
        <Route element={<Layout />}>
          <Route path="/admin/restaurantes" element={<Restaurants />} />
          <Route path="/admin/empleados" element={<Employees />} />
          <Route path="/admin/asignacion" element={<Assignment />} />
          <Route path="/admin/mesas" element={<Tables />} />
        </Route>
      </Route>

      <Route element={<ProtectedRoute role="gerente" />}>
        <Route element={<Layout />}>
          <Route path="/gerente/pedidos" element={<ActiveOrders />} />
          <Route path="/gerente/platos" element={<Dishes />} />
          <Route path="/gerente/menu" element={<RestaurantMenu />} />
          <Route path="/gerente/factura" element={<Invoice />} />
          <Route path="/gerente/reportes" element={<Reports />} />
        </Route>
      </Route>

      <Route element={<ProtectedRoute role="chef" />}>
        <Route element={<Layout />}>
          <Route path="/chef/inicio" element={<ChefHome />} />
          <Route path="/chef/sin-asignar" element={<Unassigned />} />
          <Route path="/chef/mis-pedidos" element={<MyOrders />} />
        </Route>
      </Route>

      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  )
}
