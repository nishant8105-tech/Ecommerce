import React, { useContext } from 'react'
import './ProductItem.css'
import { Link } from 'react-router-dom'
import { ShopContext } from '../../context/ShopContext'

const ProductItem = (props) => {
  const { addToCart } = useContext(ShopContext)

  return (
    <div className="productitem">
      <Link to={`/product/${props.id}`} style={{ textDecoration: 'none' }}>
        <div className="productitem-image">
          <img src={props.image} alt={props.name} />
          <div className="productitem-overlay">
            <p>View Details</p>
          </div>
        </div>
      </Link>
      <p className="productitem-name">{props.name}</p>
      <div className="productitem-prices">
        <div className="productitem-price-new">${props.new_price}</div>
        <div className="productitem-price-old">${props.old_price}</div>
      </div>
      <button className="productitem-addcart" onClick={() => addToCart(props.id)}>
        Add to Cart
      </button>
    </div>
  )
}

export default ProductItem
