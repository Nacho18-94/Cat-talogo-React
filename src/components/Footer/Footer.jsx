import './Footer.css'

const Footer = () => {
  const currentYear = new Date().getFullYear()
  
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-section">
          <h3>ReactShop</h3>
          <p>Tu tienda online de confianza</p>
        </div>
        
        <div className="footer-section">
          <h4>Contacto</h4>
          <p>email: info@reactshop.com</p>
          <p>tel: +1 234 567 890</p>
        </div>
      </div>
      
      <div className="footer-bottom">
        <p>&copy; {currentYear} ReactShop. Todos los derechos reservados.</p>
      </div>
    </footer>
  )
}

export default Footer