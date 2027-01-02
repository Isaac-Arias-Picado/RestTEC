// Menu y rutas de cada rol
export const sections = {
  admin: [
    { path: '/admin/restaurantes', label: 'Restaurantes' },
    { path: '/admin/empleados', label: 'Empleados' },
    { path: '/admin/asignacion', label: 'Asignación' },
    { path: '/admin/mesas', label: 'Mesas' },
  ],
  gerente: [
    { path: '/gerente/pedidos', label: 'Pedidos' },
    { path: '/gerente/platos', label: 'Platos' },
    { path: '/gerente/menu', label: 'Menú' },
    { path: '/gerente/factura', label: 'Factura' },
    { path: '/gerente/reportes', label: 'Reportes' },
  ],
  chef: [
    { path: '/chef/inicio', label: 'Inicio' },
    { path: '/chef/sin-asignar', label: 'Sin asignar' },
    { path: '/chef/mis-pedidos', label: 'Mis pedidos' },
  ],
}

export const homeOf = (role) => sections[role][0].path
