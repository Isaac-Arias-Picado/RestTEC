import { Navigate, Outlet } from 'react-router-dom'
import { useSession } from '../context/Session.jsx'
import { homeOf } from '../routes.js'

export default function ProtectedRoute({ role }) {
  const { user } = useSession()
  if (!user) return <Navigate to="/login" replace />
  if (user.role !== role) return <Navigate to={homeOf(user.role)} replace />
  return <Outlet />
}
