import React, { useState } from 'react'
import { useAuth } from '../../contexts/AuthContext'
import { Helmet } from 'react-helmet'
import { useNavigate, useLocation } from 'react-router-dom'
import './Login.css'
import { toast } from '../../utils/toast'

const Login = () => {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState(null)
  const [loading, setLoading] = useState(false)

  const { login } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()

  const from = location.state?.from?.pathname || '/'

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError(null)
    setLoading(true)
    try {
      await login(username, password)
      toast.success('Sesión iniciada')
      navigate(from, { replace: true })
    } catch (err) {
      toast.error(err.message)
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="login-page">
      <Helmet>
        <title>ReactShop - Iniciar sesión</title>
      </Helmet>
      <h2>Iniciar sesión</h2>
      <form onSubmit={handleSubmit} className="login-form">
        <label>
          Usuario:
          <input type="text" value={username} onChange={(e) => setUsername(e.target.value)} />
        </label>
        <label>
          Contraseña:
          <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
        </label>
        {error && <div className="error">{error}</div>}
        <button type="submit" disabled={loading}>{loading ? 'Entrando...' : 'Entrar'}</button>
      </form>
      <div className="login-hint" style={{ marginTop: 12 }}>
        <small>Demo Admin: Usuario <strong>admin</strong> | Contraseña <strong>admin</strong></small>
      </div>
    </div>
  )
}

export default Login
