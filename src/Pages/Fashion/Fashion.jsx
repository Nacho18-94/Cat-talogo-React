import { useState, useEffect } from 'react'
import * as api from '../../services/api'
import { toast } from '../../utils/toast'
import './Fashion.css'
import { Helmet } from 'react-helmet'
import { useCart } from '../../contexts/CartContext'

const Fashion = () => {
  const [fashionProducts, setFashionProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const { addToCart } = useCart()

  useEffect(() => {
    const fetchFashionProducts = async () => {
      try {
        const data = await api.getProductsByCategory("women's clothing")
        const data2 = await api.getProductsByCategory("men's clothing")
        setFashionProducts([...data, ...data2])
      } catch (error) {
        console.error('Error fetching fashion products:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchFashionProducts()
  }, [])

  if (loading) return <div className="loading">Cargando productos de moda...</div>

  return (
    <div className="fashion">
      <Helmet>
        <title>ReactShop - Moda</title>
        <meta name="description" content="Encuentra las últimas tendencias en moda" />
      </Helmet>
      <div className="fashion-hero">
        <h1>Moda y Vestimenta</h1>
        <p>Descubre las últimas tendencias en moda</p>
      </div>
      <div className="products-grid">
        {fashionProducts.map(product => (
          <div key={product.id} className="product-card">
            <img src={product.image} alt={product.title} />
            <div className="product-info">
              <h3>{product.title}</h3>
              <p className="product-category">{product.category}</p>
              <p className="product-price">${product.price}</p>
              <button 
                onClick={() => { addToCart(product); toast.success('Producto agregado al carrito') }}
                aria-label={`Agregar ${product.title} al carrito`}
                className="add-to-cart-btn"
              >
                Agregar al Carrito
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Fashion