import React from 'react'
import './Footer.css'
import footer_logo from '../../assets/Frontend_Assets/logo_big.png'
import instagram_icon from '../../assets/Frontend_Assets/instagram_icon.png'
import pintester_icon from '../../assets/Frontend_Assets/pintester_icon.png'
import whatsapp_icon from '../../assets/Frontend_Assets/whatsapp_icon.png'

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-section">
          <img src={footer_logo} alt="Shopper Logo" />
          <p className="footer-description">
            Your one-stop shop for fashion and lifestyle products. Discover quality items from top brands.
          </p>
          <div className="footer-social">
            <img src={instagram_icon} alt="Instagram" />
            <img src={pintester_icon} alt="Pinterest" />
            <img src={whatsapp_icon} alt="WhatsApp" />
          </div>
        </div>

        <div className="footer-section">
          <h3>Company</h3>
          <ul>
            <li><a href="/">About Us</a></li>
            <li><a href="/">Careers</a></li>
            <li><a href="/">Blog</a></li>
            <li><a href="/">Press</a></li>
          </ul>
        </div>

        <div className="footer-section">
          <h3>Shopping</h3>
          <ul>
            <li><a href="/mens">Men's Fashion</a></li>
            <li><a href="/womens">Women's Fashion</a></li>
            <li><a href="/kids">Kids Collection</a></li>
            <li><a href="/">Sale & Offers</a></li>
          </ul>
        </div>

        <div className="footer-section">
          <h3>Support</h3>
          <ul>
            <li><a href="/">Contact Us</a></li>
            <li><a href="/">Shipping Info</a></li>
            <li><a href="/">Returns</a></li>
            <li><a href="/">FAQ</a></li>
          </ul>
        </div>

        <div className="footer-section">
          <h3>Legal</h3>
          <ul>
            <li><a href="/">Privacy Policy</a></li>
            <li><a href="/">Terms & Conditions</a></li>
            <li><a href="/">Cookie Policy</a></li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <hr />
        <div className="footer-copyright">
          <p>&copy; 2024 Shopper. All rights reserved.</p>
          <p>Made with ❤️ for fashion lovers</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
