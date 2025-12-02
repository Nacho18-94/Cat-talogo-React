import { useState, useEffect } from 'react'
import { toast } from '../../utils/toast'
import { useCart } from '../../contexts/CartContext'
import './ProductList.css'
import styled from 'styled-components'
import { Link } from 'react-router-dom'
import * as api from '../../services/api'

const ProductList = () => {
  const [products, setProducts] = useState([])
  const [query, setQuery] = useState('')
  const [page, setPage] = useState(1)
  const itemsPerPage = 8
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [retryCount, setRetryCount] = useState(0)

  const fetchProducts = async () => {
    try {
      setLoading(true)
      setError(null)
      const data = await api.getProducts(1, 500)
      setProducts(data)
      
    } catch (err) {
      setError(err.message)
      console.error('Error fetching products:', err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchProducts()
  }, [retryCount]) 

  const handleRetry = () => {
    setRetryCount(prev => prev + 1)
  }

  const handleUseDemoData = async () => {
    setError(null)
    try {
      setLoading(true)
      const data = await api.getProducts(1, 500)
      setProducts(data)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  const { addToCart } = useCart()

  const handleAddToCart = (e, product) => {
    e.preventDefault() 
    e.stopPropagation()
    addToCart(product)
    toast.success('Producto agregado al carrito')
  }

  if (loading) {
    return (
      <div className="product-list">
        <div className="loading-container">
          <div className="spinner"></div>
          <h3>Cargando productos...</h3>
          <p>Estamos preparando los mejores productos para ti</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="product-list">
        <div className="error-container">
          <div className="error-icon">⚠️</div>
          <h3>¡Ups! Algo salió mal</h3>
          <p className="error-message">{error}</p>
          <div className="error-actions">
            <button onClick={handleRetry} className="retry-btn">
              Reintentar
            </button>
            <button 
              onClick={handleUseDemoData} 
              className="offline-btn"
            >
              Usar datos de demostración
            </button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="product-list">
      <h2>Nuestros Productos ({products.length})</h2>
      <div className="list-controls">
        <input aria-label="Buscar productos" placeholder="Buscar por nombre o categoría..." value={query} onChange={(e) => { setQuery(e.target.value); setPage(1) }} />
      </div>
      <div className="products-grid">
        {products
          .filter(p => {
            const q = query.trim().toLowerCase()
            if (!q) return true
            const title = (p?.title || '').toString().toLowerCase()
            const category = (p?.category || '').toString().toLowerCase()
            return title.includes(q) || category.includes(q)
          })
          .slice((page - 1) * itemsPerPage, page * itemsPerPage)
          .map((product, idx) => (
          <div key={product?.id ?? idx} className="product-card">
            <Link to={`/producto/${product?.id ?? ''}`} className="product-link">
              <img src={product?.image || 'https://via.placeholder.com/150?text=Sin+imagen'} alt={product?.title ?? 'Producto'} />
              <div className="product-info">
                <StyledTitle>{product.title ?? 'Sin título'}</StyledTitle>
                <p className="product-category">{product.category ?? 'Sin categoría'}</p>
                <p className="product-price">${Number(product?.price ?? 0).toFixed(2)}</p>
                <p className="product-rating">
                  ⭐ {product.rating?.rate || 'N/A'} ({product.rating?.count || 0} reviews)
                </p>
              </div>
            </Link>
            <button 
              onClick={(e) => handleAddToCart(e, product)}
              className="add-to-cart-btn"
              aria-label={`Agregar ${product.title} al carrito`}
            >
              Agregar al Carrito
            </button>
          </div>
        ))}
        {products.filter(p => {
          const q = query.trim().toLowerCase()
          if (!q) return true
          const title = (p?.title || '').toString().toLowerCase()
          const category = (p?.category || '').toString().toLowerCase()
          return title.includes(q) || category.includes(q)
        }).length === 0 && (
          <div className="no-results">No se encontraron productos que coincidan con tu búsqueda</div>
        )}
      </div>
      <div className="pagination">
        {Array.from({ length: Math.max(1, Math.ceil(products.filter(p => {
          const q = query.trim().toLowerCase()
          if (!q) return true
          const title = (p?.title || '').toString().toLowerCase()
          const category = (p?.category || '').toString().toLowerCase()
          return title.includes(q) || category.includes(q)
        }).length / itemsPerPage)) }).map((_, idx) => (
          <button key={idx} className={page === idx + 1 ? 'active' : ''} onClick={() => setPage(idx + 1)}>{idx + 1}</button>
        ))}
      </div>
    </div>
  )
}

export default ProductList

const StyledTitle = styled.h3`
  font-size: 1rem;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`