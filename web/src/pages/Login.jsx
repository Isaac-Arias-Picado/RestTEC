import { useState } from 'react'
import { Alert, Button, Form } from 'react-bootstrap'
import { Navigate } from 'react-router-dom'
import { useSession } from '../context/Session.jsx'
import { homeOf } from '../routes.js'

export default function Login() {
  const { user, login } = useSession()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState(false)

  if (user) return <Navigate to={homeOf(user.role)} replace />

  function handleSubmit(event) {
    event.preventDefault()
    setError(!login(email, password))
  }

  return (
    <main className="rt-login px-3">
      <h1 className="display-4 text-center mb-3">RestTEC</h1>
      <Form className="rt-panel" onSubmit={handleSubmit}>
        {error && <Alert variant="danger">El correo o la contraseña no coinciden.</Alert>}
        <Form.Group className="mb-3" controlId="email">
          <Form.Label>Correo electrónico</Form.Label>
          <Form.Control type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
        </Form.Group>
        <Form.Group className="mb-4" controlId="password">
          <Form.Label>Contraseña</Form.Label>
          <Form.Control type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
        </Form.Group>
        <Button type="submit" className="w-100">Iniciar sesión</Button>
      </Form>
    </main>
  )
}
