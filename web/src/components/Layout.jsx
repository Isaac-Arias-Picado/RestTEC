import { Button, Container, Nav, Navbar } from 'react-bootstrap'
import { NavLink, Outlet } from 'react-router-dom'
import { useSession } from '../context/Session.jsx'
import { sections } from '../routes.js'

export default function Layout() {
  const { user, logout } = useSession()

  return (
    <>
      <Navbar expand="lg" data-bs-theme="dark" className="rt-navbar">
        <Container>
          <Navbar.Brand className="rt-display fs-3">RestTEC</Navbar.Brand>
          <Navbar.Toggle aria-controls="main-nav" />
          <Navbar.Collapse id="main-nav">
            <Nav className="me-auto">
              {sections[user.role].map((s) => (
                <Nav.Link key={s.path} as={NavLink} to={s.path}>
                  {s.label}
                </Nav.Link>
              ))}
            </Nav>
            <span className="text-white me-3">{user.name}</span>
            <Button variant="outline-light" size="sm" onClick={logout}>
              Cerrar sesión
            </Button>
          </Navbar.Collapse>
        </Container>
      </Navbar>
      <Container className="py-4">
        <Outlet />
      </Container>
    </>
  )
}
