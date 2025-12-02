import React, { createContext, useContext, useState, useEffect } from 'react'

const AuthContext = createContext()

export const useAuth = () => useContext(AuthContext)

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    try {
      const stored = localStorage.getItem('reactshop_user')
      return stored ? JSON.parse(stored) : null
    } catch (e) {
      console.error('Error parsing user from localStorage', e)
      return null
    }
  })

  useEffect(() => {
    try {
      if (user) localStorage.setItem('reactshop_user', JSON.stringify(user))
      else localStorage.removeItem('reactshop_user')
    } catch (e) {
      console.error('Error saving user to localStorage', e)
    }
  }, [user])

  const login = async (username, password) => {
    // Simular login sin backend
    // Reemplazar por petición real si se dispone de endpoint
    if (!username) throw new Error('Se requiere nombre de usuario')
    // Simulación: aceptamos cualquier password
    // Asignar rol: si el usuario es 'admin' y password 'admin' lo marcamos como admin
    const role = (username === 'admin' && password === 'admin') ? 'admin' : 'user'
    const userObj = { username, token: 'mock-token-123', role }
    setUser(userObj)
    return userObj
  }

  const logout = () => setUser(null)

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export default AuthContext
