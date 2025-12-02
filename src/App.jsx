import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import './App.css'
import SafeToastContainer from './components/SafeToastContainer/SafeToastContainer'
import 'react-toastify/dist/ReactToastify.css'
import Header from './components/Header/Header'
import Footer from './components/Footer/Footer'
import Home from './Pages/Home/Home'
import Fashion from './Pages/Fashion/Fashion'
import Cart from './components/Cart/Cart'
import ProductDetail from './components/ProductDetail/ProductDetail'
import { CartProvider } from './contexts/CartContext'
import { AuthProvider } from './contexts/AuthContext'
import ProtectedRoute from './components/ProtectedRoute/ProtectedRoute'
import Login from './Pages/Auth/Login'
import Admin from './Pages/Admin/Admin'

function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <Router>
          <div className="App">
            <Header />
            <main className="main-content">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/moda" element={<Fashion />} />
                <Route path="/carrito" element={<Cart />} />
                <Route 
                  path="/producto/:id" 
                  element={<ProductDetail />} 
                />
                <Route path="/login" element={<Login />} />
                <Route path="/admin" element={<ProtectedRoute requiredRole="admin"><Admin /></ProtectedRoute>} />
              </Routes>
            </main>
            <Footer />
            <SafeToastContainer position="top-right" autoClose={3000} />
          </div>
        </Router>
      </CartProvider>
    </AuthProvider>
  )
}

export default App