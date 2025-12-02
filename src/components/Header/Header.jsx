import { Link } from 'react-router-dom'
import { useCart } from '../../contexts/CartContext'
import { useAuth } from '../../contexts/AuthContext'
import { FaUser, FaSignOutAlt, FaShoppingCart } from 'react-icons/fa'
import './Header.css'
import { useState } from 'react'

const Header = () => {
  const [open, setOpen] = useState(false)
  const { cart } = useCart()
  const totalQty = cart.reduce((sum, it) => sum + (it.quantity || 0), 0)
  const { user, logout } = useAuth()
  const handleLinkClick = () => setOpen(false)

  return (
    <header className="header">
      <nav className="navbar">
        <div className="navbar-brand">
          <Link to="/">
            <h1>ReactShop</h1>
          </Link>
        </div>
        <button className="nav-toggler" aria-expanded={open} onClick={() => setOpen(prev => !prev)} aria-label="Toggle navigation">☰</button>
            <ul className={`navbar-nav ${open ? 'open' : ''}`}>
          <li className="nav-item">
            <Link onClick={handleLinkClick} to="/" className="nav-link">Inicio</Link>
          </li>
          <li className="nav-item">
            <Link onClick={handleLinkClick} to="/moda" className="nav-link">Moda</Link>
          </li>
          <li className="nav-item">
            <Link onClick={handleLinkClick} to="/carrito" className="nav-link"> <FaShoppingCart /> Carrito ({totalQty})</Link>
          </li>
          {user ? (
            <>
              {user.role === 'admin' && (
                <li className="nav-item">
                  <Link onClick={handleLinkClick} to="/admin" className="nav-link">Admin</Link>
                </li>
              )}
              <li className="nav-item">
                <button className="nav-link logout-btn" onClick={() => logout()} aria-label="Cerrar sesión"><FaSignOutAlt /> Salir ({user.username})</button>
              </li>
            </>
          ) : (
            <li className="nav-item">
              <Link onClick={handleLinkClick} to="/login" className="nav-link"><FaUser /> Ingresar</Link>
            </li>
          )}
        </ul>
      </nav>
    </header>
  )
}

export default Header