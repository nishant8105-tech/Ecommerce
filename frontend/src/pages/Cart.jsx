import React, { useContext } from 'react'
import './Cart.css'
import { ShopContext } from '../context/ShopContext'
import cart_cross_icon from '../assets/Frontend_Assets/cart_cross_icon.png'
import { useNavigate } from 'react-router-dom'

const Cart = () => {
  const { all_product, cartItems, removeFromCart, getTotalCartAmount } = useContext(ShopContext)
  const [promoCode, setPromoCode] = React.useState('')
  const [discount, setDiscount] = React.useState(0)
  const navigate = useNavigate()

  const handlePromoCode = () => {
    if (promoCode === 'SAVE10') {
      setDiscount(getTotalCartAmount() * 0.1)
    } else if (promoCode === 'SAVE20') {
      setDiscount(getTotalCartAmount() * 0.2)
    } else {
      setDiscount(0)
      alert('Invalid promo code')
    }
  }

  const cartProductsList = all_product.filter((item) => cartItems[item.id] > 0)

  const subtotal = getTotalCartAmount()
  const shippingFee = subtotal > 100 ? 0 : 15
  const total = subtotal - discount + shippingFee

  if (cartProductsList.length === 0) {
    return (
      <div className="cart">
        <div className="cart-empty">
          <h2>Your cart is empty</h2>
          <p>Add some items to get started!</p>
          <button onClick={() => navigate('/')}>Continue Shopping</button>
        </div>
      </div>
    )
  }

  return (
    <div className="cart">
      <div className="cart-format-main">
        <div className="cart-items">
          <h2>Shopping Cart</h2>
          <div className="cart-format-main-heading">
            <p>Products</p>
            <p>Title</p>
            <p>Price</p>
            <p>Quantity</p>
            <p>Total</p>
            <p>Remove</p>
          </div>
          <hr />

          {cartProductsList.map((item) => (
            <div key={item.id}>
              <div className="cart-format-main-heading cart-items-format">
                <img src={item.image} alt="" className="cart-icon-product" />
                <p>{item.name}</p>
                <p>${item.new_price}</p>
                <button className="cart-quantity">{cartItems[item.id]}</button>
                <p>${item.new_price * cartItems[item.id]}</p>
                <img
                  className="cart-cross-icon"
                  src={cart_cross_icon}
                  alt=""
                  onClick={() => removeFromCart(item.id)}
                />
              </div>
              <hr />
            </div>
          ))}
        </div>

        <div className="cart-totals">
          <h2>Cart Totals</h2>
          <div className="cart-totals-details">
            <div className="cart-totals-item">
              <p>Subtotal</p>
              <p>${subtotal.toFixed(2)}</p>
            </div>
            <hr />
            <div className="cart-totals-item">
              <p>Shipping Fee</p>
              <p>{shippingFee === 0 ? 'FREE' : `$${shippingFee}`}</p>
            </div>
            <hr />
            {discount > 0 && (
              <>
                <div className="cart-totals-item discount">
                  <p>Discount</p>
                  <p>-${discount.toFixed(2)}</p>
                </div>
                <hr />
              </>
            )}
            <div className="cart-totals-item total">
              <p>Total</p>
              <p>${total.toFixed(2)}</p>
            </div>
          </div>

          <div className="cart-promo">
            <p>If you have a promo code, Enter it here</p>
            <div className="cart-promo-input">
              <input
                type="text"
                placeholder="Promo code"
                value={promoCode}
                onChange={(e) => setPromoCode(e.target.value)}
              />
              <button onClick={handlePromoCode}>Submit</button>
            </div>
            <small>Demo codes: SAVE10 (10% off), SAVE20 (20% off)</small>
          </div>

          <button className="cart-proceed">PROCEED TO CHECKOUT</button>
        </div>
      </div>
    </div>
  )
}

export default Cart
