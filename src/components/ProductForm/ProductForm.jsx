import React, { useState, useEffect } from 'react'
import './ProductForm.css'

const ProductForm = ({ initialValues = null, onSubmit, onCancel }) => {
  const [form, setForm] = useState({ title: '', price: '', description: '', category: 'uncategorized', image: '' })
  const [errors, setErrors] = useState({})
  const [preview, setPreview] = useState('')

  useEffect(() => {
    if (initialValues) {
      setForm({
        title: initialValues.title || '',
        price: initialValues.price || '',
        description: initialValues.description || '',
        category: initialValues.category || '',
        image: initialValues.image || ''
      })
      setPreview(initialValues.image || '')
    }
  }, [initialValues])

  const validate = () => {
    const e = {}
    if (!form.title) e.title = 'Nombre es obligatorio'
    if (!form.price || Number(form.price) <= 0) e.price = 'Precio debe ser mayor a 0'
    if (!form.description || form.description.length < 10) e.description = 'Descripción mínima 10 caracteres'
    return e
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm(prev => ({ ...prev, [name]: value }))
    if (name === 'image') setPreview(value)
  }

  const handleFileChange = (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    if (file.size > 2 * 1024 * 1024) { // 2MB
      setErrors({ ...errors, image: 'El archivo es demasiado grande (máx 2MB)' })
      return
    }
    const reader = new FileReader()
    reader.onload = () => {
      const result = reader.result
      setForm(prev => ({ ...prev, image: result }))
      setPreview(result)
    }
    reader.readAsDataURL(file)
  }

  const sanitizeBeforeSubmit = (payload) => {
    return {
      title: (payload.title || '').trim(),
      price: Number(payload.price) || 0,
      description: (payload.description || '').trim(),
      category: payload.category?.trim() || 'uncategorized',
      image: payload.image || ''
    }
  }

  const [loadingSubmit, setLoadingSubmit] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    const validation = validate()
    if (Object.keys(validation).length) {
      setErrors(validation)
      return
    }
    setErrors({})
    try {
      setLoadingSubmit(true)
      const payload = sanitizeBeforeSubmit({ ...form })
      if (!payload.title) throw new Error('Nombre inválido')
      if (!payload.price || payload.price <= 0) throw new Error('Precio inválido')
      await onSubmit(payload)
    } catch (err) {
      setErrors({ form: err.message || 'Error al enviar datos' })
    } finally {
      setLoadingSubmit(false)
    }
  }

  const isEdit = !!initialValues

  return (
    <form className="product-form" onSubmit={handleSubmit}>
      <h3 className="form-title">{isEdit ? 'Editar Producto' : 'Nuevo Producto'}</h3>
      {errors.form && <div className="error" style={{ marginBottom: 10 }}>{errors.form}</div>}
      <div>
        <label>Nombre</label>
        <input name="title" value={form.title} onChange={handleChange} />
        {errors.title && <small className="error">{errors.title}</small>}
      </div>
      <div>
        <label>Precio</label>
        <input name="price" type="number" step="0.01" value={form.price} onChange={handleChange} />
        {errors.price && <small className="error">{errors.price}</small>}
      </div>
      <div>
        <label>Descripción</label>
        <textarea name="description" value={form.description} onChange={handleChange} />
        {errors.description && <small className="error">{errors.description}</small>}
      </div>
      <div>
        <label>Categoría</label>
        <input name="category" value={form.category} onChange={handleChange} />
      </div>
      <div>
        <label>Imagen (url)</label>
        <input name="image" value={form.image} onChange={handleChange} placeholder="Pegar URL o subir archivo" />
        <div style={{ marginTop: '8px' }}>
          <label>O subir imagen</label>
          <input type="file" accept="image/*" onChange={handleFileChange} />
        </div>
        {errors.image && <small className="error">{errors.image}</small>}
        {preview && (
          <div className="preview">
            <img alt="preview" src={preview} style={{ maxWidth: '120px', marginTop: 8 }} />
          </div>
        )}
      </div>
      <div className="actions">
        <button type="submit" disabled={loadingSubmit}>{loadingSubmit ? 'Guardando...' : 'Guardar'}</button>
        <button type="button" className="cancel-btn" onClick={onCancel} disabled={loadingSubmit}>Cancelar</button>
      </div>
    </form>
  )
}

export default ProductForm
