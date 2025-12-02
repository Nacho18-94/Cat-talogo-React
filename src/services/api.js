const STORAGE_KEY = 'reactshop_products'
const DEMO_JSON = '/demo-products.json'

async function seedIfEmpty() {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) return JSON.parse(raw)
    try {
        const res = await fetch(DEMO_JSON, { cache: 'no-cache' })
        if (res.ok) {
            const data = await res.json()
            localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
            return data
        }
    } catch (err) {
    }
    const fallback = [
        {
            id: 1,
            title: 'Camiseta Básica',
            price: 19.99,
            description: 'Camiseta de algodón, cómoda y ligera',
            category: 'clothing',
            image: 'https://via.placeholder.com/300x300.png?text=Camiseta'
        },
        {
            id: 2,
            title: 'Jeans Clásicos',
            price: 49.99,
            description: 'Jeans clásicos para uso diario',
            category: 'clothing',
            image: 'https://via.placeholder.com/300x300.png?text=Jeans'
        }
    ]
    localStorage.setItem(STORAGE_KEY, JSON.stringify(fallback))
    return fallback
}

const readAll = async () => {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return await seedIfEmpty()
    try {
        return JSON.parse(raw) || []
    } catch (err) {
        console.error('Error parsing products in localStorage', err)
        return []
    }
}

const writeAll = (arr) => {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(arr))
        return true
    } catch (err) {
        console.error('Error saving products to localStorage', err)
        return false
    }
}

export const getProducts = async (page = 1, limit = 200) => {
    const all = await readAll()
    const start = (page - 1) * limit
    return all.slice(start, start + limit)
}

export const getProduct = async (id) => {
    if (!id && id !== 0) return null
    const all = await readAll()
    return all.find(p => String(p?.id) === String(id)) || null
}

export const createProduct = async (product) => {
    const all = await readAll()
    const nextId = (() => {
        const ids = all.map(p => Number(p?.id) || 0)
        const max = ids.length ? Math.max(...ids) : 0
        return max + 1
    })()
    const newP = { ...product, id: nextId }
    const result = [newP, ...all]
    writeAll(result)
    return newP
}

export const updateProduct = async (id, product) => {
    const all = await readAll()
    const idx = all.findIndex(p => String(p?.id) === String(id))
    if (idx === -1) throw new Error('Producto no encontrado')
    const updated = { ...all[idx], ...product, id: all[idx].id }
    all[idx] = updated
    writeAll(all)
    return updated
}

export const deleteProduct = async (id) => {
    const all = await readAll()
    const idx = all.findIndex(p => String(p?.id) === String(id))
    if (idx === -1) throw new Error('Producto no encontrado')
    const removed = all.splice(idx, 1)[0]
    writeAll(all)
    return removed
}

export const getProductsByCategory = async (category) => {
    const all = await readAll()
    if (!category) return all
    const lc = String(category).toLowerCase()
    return all.filter(p => String(p?.category || '').toLowerCase() === lc)
}

export default {
    getProducts,
    getProduct,
    createProduct,
    updateProduct,
    deleteProduct,
    getProductsByCategory
}


