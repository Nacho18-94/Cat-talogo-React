import ProductList from "../../components/ProductList/ProductList"
import { Helmet } from 'react-helmet'
import "./Home.css"

const Home = () => {
  return (
    <div className="home">
      <Helmet>
        <title>ReactShop - Inicio</title>
        <meta name="description" content="Encuentra productos de calidad en ReactShop" />
      </Helmet>
      <div className="hero-section">
        <h1>Bienvenido a ReactShop</h1>
        <p>Descubre los mejores productos al mejor precio</p>
      </div>
      <ProductList />
    </div>
  )
}

export default Home