import React, { useState, useEffect } from 'react'
import ProductForm from '../../components/ProductForm/ProductForm'
import ConfirmModal from '../../components/Modal/ConfirmModal'
import { Helmet } from 'react-helmet'
import * as api from '../../services/api'
import { useAuth } from '../../contexts/AuthContext'
import { toast } from '../../utils/toast'
import './Admin.css'

const Admin = () => {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [editing, setEditing] = useState(null)
  const [showForm, setShowForm] = useState(false)

  const fetchProducts = async () => {
    try {
      setLoading(true)
      const data = await api.getProducts(1, 100)
      if (Array.isArray(data)) {
        setProducts(data)
      } else if (data && typeof data === 'object') {
        const arr = data.products || data.items || []
        setProducts(Array.isArray(arr) ? arr : [])
      } else {
        setProducts([])
      }
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchProducts()
  }, [])

  const { user } = useAuth()

  if (!user || user.role !== 'admin') {
    return (
      <div className="admin-page">
        <Helmet>
          <title>ReactShop - Admin</title>
        </Helmet>
        <h2>Acceso denegado</h2>
        <p>Debes iniciar sesión como administrador para gestionar productos.</p>
      </div>
    )
  }

  const handleCreate = async (payload) => {
    try {
    const newP = await api.createProduct(payload)
    if (!newP || typeof newP !== 'object') {
      toast.error('La respuesta del servidor no es válida')
      return
    }
    const safeNew = {
      id: newP.id ?? `${Date.now()}`,
      title: newP.title ?? payload.title ?? 'Sin nombre',
      price: newP.price ?? payload.price ?? 0,
      category: newP.category ?? payload.category ?? 'uncategorized',
      description: newP.description ?? payload.description ?? '',
      image: newP.image ?? payload.image ?? ''
    }
    setProducts(prev => [safeNew, ...prev])
    setShowForm(false)
    toast.success('Producto creado')
    } catch (err) {
      toast.error('Error creando producto: ' + err.message)
    }
  }

  const handleEdit = (product) => {
    if (!product || typeof product !== 'object') {
      toast.error('Producto inválido para editar')
      return
    }
    setEditing(product)
    setShowForm(true)
  }

  const handleUpdate = async (payload) => {
    try {
      const updated = await api.updateProduct(editing.id, payload)
      if (!updated || typeof updated !== 'object') {
        toast.error('Respuesta inválida al actualizar')
        return
      }
      setProducts(prev => prev.map(p => p.id === updated.id ? updated : p))
      setEditing(null)
      setShowForm(false)
      toast.success('Producto actualizado')
    } catch (err) {
      toast.error('Error actualizando producto: ' + err.message)
    }
  }

  const [confirmOpen, setConfirmOpen] = useState(false)
  const [productToDelete, setProductToDelete] = useState(null)

  const handleDelete = (id) => {
    if (!id) {
      toast.error('ID de producto inválido')
      return
    }
    setProductToDelete(id)
    setConfirmOpen(true)
  }

  const confirmDelete = async () => {
    try {
      await api.deleteProduct(productToDelete)
      setProducts(prev => prev.filter(p => p.id !== productToDelete))
      setProductToDelete(null)
      setConfirmOpen(false)
      toast.success('Producto eliminado')
    } catch (err) {
      toast.error('Error eliminando producto: ' + err.message)
    }
  }

  return (
    <div className="admin-page">
      <Helmet>
        <title>ReactShop - Admin</title>
      </Helmet>
      <h2>Administración de Productos</h2>

      <div className="admin-actions">
        <button onClick={() => { setShowForm(true); setEditing(null) }}>Nuevo Producto</button>
      </div>

      {showForm && (
        <ProductForm
          initialValues={editing}
          onCancel={() => { setShowForm(false); setEditing(null) }}
          onSubmit={editing ? handleUpdate : handleCreate}
        />
      )}

      {loading && <p>Cargando...</p>}
      {error && <p className="error">Error: {error}</p>}
      <div className="table-responsive">
        <table className="admin-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Nombre</th>
            <th>Precio</th>
            <th>Categoría</th>
            <th>Acciones</th>
          </tr>
        </thead>
          <tbody>
          {products.map((p, idx) => (
            <tr key={p?.id ?? idx}>
              <td data-label="ID"><span className="value">{p?.id ?? '—'}</span></td>
              <td data-label="Nombre"><span className="value">{p?.title ?? '—'}</span></td>
              <td data-label="Precio"><span className="value">${p?.price ?? '0.00'}</span></td>
              <td data-label="Categoría"><span className="value">{p?.category ?? '—'}</span></td>
              <td data-label="Acciones">
                <span className="actions">
                  <button onClick={() => handleEdit(p)}>Editar</button>
                  <button onClick={() => handleDelete(p.id)}>Eliminar</button>
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      </div>
      <ConfirmModal open={confirmOpen} message="¿Estás seguro de eliminar este producto?" onConfirm={confirmDelete} onCancel={() => setConfirmOpen(false)} />
    </div>
  )
}

export default Admin
