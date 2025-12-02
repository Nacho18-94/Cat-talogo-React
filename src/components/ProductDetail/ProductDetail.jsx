import { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import './ProductDetail.css'
import { Helmet } from 'react-helmet'
import { useCart } from '../../contexts/CartContext'
import { toast } from '../../utils/toast'
import * as api from '../../services/api'

const ProductDetail = () => {
  const { id } = useParams()
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [selectedImage, setSelectedImage] = useState(0)
  const { addToCart } = useCart()

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true)
        setError(null)
        
        const data = await api.getProduct(id)
        setProduct(data)
        
      } catch (err) {
        setError(err.message)
        console.error('Error fetching product:', err)
      } finally {
        setLoading(false)
      }
    }

    if (id) {
      fetchProduct()
    }
  }, [id])

  const handleRetry = () => {
    setLoading(true)
    setError(null)
  }

  // Estado de carga
  if (loading) {
    return (
      <div className="product-detail-loading">
        <div className="skeleton-header"></div>
        <div className="skeleton-content">
          <div className="skeleton-image"></div>
          <div className="skeleton-info">
            <div className="skeleton-title"></div>
            <div className="skeleton-category"></div>
            <div className="skeleton-price"></div>
            <div className="skeleton-description"></div>
            <div className="skeleton-button"></div>
          </div>
        </div>
      </div>
    )
  }

  // Estado de error
  if (error) {
    return (
      <div className="product-detail-error">
        <div className="error-content">
          <div className="error-icon">❌</div>
          <h2>Producto no disponible</h2>
          <p className="error-text">{error}</p>
          <div className="error-actions">
            <button onClick={handleRetry} className="retry-btn">
              Reintentar
            </button>
            <button 
              onClick={() => window.history.back()} 
              className="back-btn"
            >
              Volver atrás
            </button>
          </div>
        </div>
      </div>
    )
  }

  

  // Estado de producto no encontrado
  if (!product) {
    return (
      <div className="product-detail-error">
        <div className="error-content">
          <h2>Producto no encontrado</h2>
          <p>El producto que buscas no existe o ha sido removido.</p>
          <button 
            onClick={() => window.history.back()} 
            className="back-btn"
          >
            Volver a la tienda
          </button>
        </div>
      </div>
    )
  }

  // Estado exitoso - Mostrar producto
  return (
    <div className="product-detail">
      <Helmet>
        <title>{product?.title ?? 'Producto'} - ReactShop</title>
        <meta name="description" content={(product?.description || '').slice(0, 150)} />
      </Helmet>
      <div className="product-detail-content">
        <div className="product-images">
            <div className="main-image">
            <img src={product?.image || 'https://via.placeholder.com/400?text=Sin+imagen'} alt={product?.title || 'Producto'} />
          </div>
        </div>
        
        <div className="product-info">
            <nav className="breadcrumb">
            <span>Inicio</span> / <span>{product?.category ?? 'Sin categoría'}</span> / <span>Producto</span>
          </nav>
          
          <h1 className="product-title">{product?.title ?? 'Sin título'}</h1>
          
          <div className="product-meta">
            <div className="product-rating">
              ⭐ {product.rating?.rate || 'N/A'} 
              <span className="rating-count">({product.rating?.count || 0} reseñas)</span>
            </div>
            <div className="product-category">
              Categoría: <span>{product?.category ?? 'Sin categoría'}</span>
            </div>
          </div>
          
          <div className="product-price">${Number(product?.price ?? 0).toFixed(2)}</div>
          
          <div className="product-description">
            <h3>Descripción</h3>
            <p>{product?.description ?? 'Sin descripción'}</p>
          </div>
          
          <div className="product-actions">
            <button 
              onClick={() => { if (!product) return; addToCart(product); toast.success('Producto agregado al carrito') }}
              className="add-to-cart-btn large"
            >
              🛒 Agregar al Carrito
            </button>
            <button className="buy-now-btn">
              Comprar Ahora
            </button>
          </div>
          
          <div className="product-features">
            <div className="feature">
              <span>🚚</span>
              <div>
                <strong>Envío Gratis</strong>
                <p>En compras mayores a $50</p>
              </div>
            </div>
            <div className="feature">
              <span>↩️</span>
              <div>
                <strong>Devoluciones</strong>
                <p>30 días de garantía</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProductDetail