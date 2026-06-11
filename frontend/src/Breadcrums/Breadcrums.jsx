import React from 'react'
import './Breadcrums.css'
import arrow_icon from '../assets/Frontend_Assets/arrow.png'

const Breadcrums = (props) => {

  const {product} = props ; 

  return (
    <div className="Breadcrums">
      HOME <img src={arrow_icon} alt="" /> SHOP <img src={arrow_icon} alt="" />{product.category} <img src={arrow_icon} alt="" /> {product.name} 
    </div>
  )
}

export default Breadcrums