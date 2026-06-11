import './App.css';
import Navbar from './components/Navbar/Navbar.jsx';
import Footer from './components/items/Footer.jsx';
import logo from './assets/Frontend_Assets/logo.png'
import cart_icon from './assets/Frontend_Assets/cart_icon.png'
import {BrowserRouter, Routes, Route } from 'react-router-dom'
import Shop from './pages/Shop.jsx';
import ShopCategory from './pages/ShopCategory.jsx';
import Product from './pages/Product.jsx';
import LoginSignup from './pages/LoginSignup.jsx';
import Cart from './pages/Cart.jsx';
import ShopContextProvider from './context/ShopContext.jsx';
import men_Banner from './assets/Frontend_Assets/banner_mens.png'
import women_Banner from './assets/Frontend_Assets/banner_women.png'
import kids_Banner from './assets/Frontend_Assets/banner_kids.png'


function App() {
  return (
    <div className="App">
      <ShopContextProvider>
        <BrowserRouter>
          <Navbar logo={logo} cart_icon={cart_icon}/>
          <Routes>
            <Route path = '/' element = {<Shop/>}/>
            <Route path = '/shop' element = {<Shop/>}/>
            <Route path = '/mens' element = {<ShopCategory  banner={men_Banner} category='men'/>}/>
            <Route path = '/womens' element = {<ShopCategory banner={women_Banner} category='women'/>}/>
            <Route path = '/kids' element = {<ShopCategory banner={kids_Banner} category='kid'/>}/>
            <Route path = '/product' element = {<Product/>}>
              <Route path = ':ProductId' element  ={<Product/>}/>
            </Route>
            <Route path = '/login' element = {<LoginSignup/>}/>
            <Route path = '/cart' element = {<Cart/>}/>
          </Routes>
          <Footer/>
        </BrowserRouter>
      </ShopContextProvider>
    </div>
  );
}

export default App;
