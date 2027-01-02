import { createContext, useContext, useState } from 'react'
import { users } from '../data/users.js'

const SessionContext = createContext(null)
const KEY = 'resttec-session'

export function SessionProvider({ children }) {
  const [user, setUser] = useState(() => JSON.parse(sessionStorage.getItem(KEY)))

  function login(email, password) {
    const found = users.find((u) => u.email === email.trim() && u.password === password)
    if (!found) return null
    const session = { email: found.email, name: found.name, role: found.role, restaurantId: found.restaurantId }
    sessionStorage.setItem(KEY, JSON.stringify(session))
    setUser(session)
    return session
  }

  function logout() {
    sessionStorage.removeItem(KEY)
    setUser(null)
  }

  return <SessionContext.Provider value={{ user, login, logout }}>{children}</SessionContext.Provider>
}

export const useSession = () => useContext(SessionContext)
