import './Cart.css'
import { useCart } from '../../contexts/CartContext'
import { useAuth } from '../../contexts/AuthContext'
import { Link, useNavigate } from 'react-router-dom'
import { toast } from '../../utils/toast'
import { FaTrash, FaShoppingCart } from 'react-icons/fa'

const Cart = () => {
  const { cart, removeFromCart, clearCart } = useCart()
  const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0)

  const { user } = useAuth()
  const navigate = useNavigate()


  if (cart.length === 0) {
    return (
      <div className="cart">
        <h2>Carrito de Compras</h2>
        <div className="empty-cart">
          <p>Tu carrito está vacío</p>
        </div>
      </div>
    )
  }

  const handleCheckout = () => {
    if (!user) {
      toast.info('Inicia sesión para finalizar la compra')
      navigate('/login', { state: { from: '/carrito' } })
      return
    }
    toast.success('Compra realizada')
    clearCart()
  }

  return (
    <div className="cart">
      <h2>Carrito de Compras</h2>
      <div className="cart-items">
        {cart.map(item => (
          <div key={item.id} className="cart-item">
            <img src={item.image} alt={item.title} />
            <div className="cart-item-info">
              <h4>{item.title}</h4>
              <p>${item.price} x {item.quantity}</p>
              <p className="item-total">Total: ${(item.price * item.quantity).toFixed(2)}</p>
            </div>
            <button 
              onClick={() => { removeFromCart(item.id); toast.info('Producto eliminado del carrito') }}
              className="remove-btn"
              aria-label={`Eliminar ${item.title} del carrito`}
            >
              <FaTrash /> Eliminar
            </button>
          </div>
        ))}
      </div>
      <div className="cart-summary">
        <div className="total">
          <strong>Total: ${total.toFixed(2)}</strong>
        </div>
        <div className="cart-actions">
          <button onClick={() => { clearCart(); toast.info('Carrito vaciado') }} className="clear-btn" aria-label="Vaciar carrito">
            <FaTrash /> Vaciar Carrito
          </button>
          <button className="checkout-btn" onClick={handleCheckout}>
            <FaShoppingCart /> Finalizar Compra
          </button>
          {!user && (
            <div className="login-note">
              <Link to="/login">Iniciar sesión</Link> para finalizar la compra
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default Cart