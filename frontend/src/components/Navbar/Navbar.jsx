import React, { useContext, useState, useRef } from 'react'
import './Navbar.css'
import { Link } from 'react-router-dom'
import { ShopContext } from '../../context/ShopContext'
import nav_dropdown from '../../assets/Frontend_Assets/nav_dropdown.png'

const Navbar = ({ logo, cart_icon }) => {

  const [menu, setMenu] = useState("Shop")
  const { getTotalCartItems } = useContext(ShopContext)
  const menuRef = useRef()

  const dropdown_toggle = (e) => {
    menuRef.current.classList.toggle('nav-menu-visible')
    e.target.classList.toggle('open')
  }

  return (
    <div className="navbar">
      <div className="nav-logo">
        <img src={logo} alt="logo" />
        <p>Shopper</p>
      </div>
      <img className='nav-dropdown' onClick={dropdown_toggle} src={nav_dropdown} alt="menu" />
      <ul ref={menuRef} className="nav-menu">
        <li onClick={() => setMenu("Shop")}><Link style={{ textDecoration: "none" }} to="/">SHOP</Link>{menu === "Shop" ? <hr /> : <></>}</li>
        <li onClick={() => setMenu("mens")}><Link style={{ textDecoration: "none" }} to="/mens">MEN</Link>{menu === "mens" ? <hr /> : <></>}</li>
        <li onClick={() => setMenu("womens")}><Link style={{ textDecoration: "none" }} to="/womens">WOMEN</Link>{menu === "womens" ? <hr /> : <></>}</li>
        <li onClick={() => setMenu("kids")}><Link style={{ textDecoration: "none" }} to="/kids">KIDS</Link>{menu === "kids" ? <hr /> : <></>}</li>
      </ul>
      <div className="nav-login-cart">
        {localStorage.getItem('auth-token')
          ? <button onClick={() => { localStorage.removeItem('auth-token'); window.location.replace('/') }}>Logout</button>
          : <Link to='/login'><button>Login</button></Link>
        }
        <Link to='/cart'><img src={cart_icon} alt="cart" /></Link>
        <div className="nav-cart-count">{getTotalCartItems()}</div>

      </div>
    </div>
  )
}

export default Navbar
