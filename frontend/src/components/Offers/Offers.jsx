import React from 'react'
import './Offers.css'
import exclusive_image from '../../assets/Frontend_Assets/exclusive_image.png'

const Offers = () => {
  return (
    <section className="Offers">
      <div className="Offers-left">
        <h1>Exclusive</h1>
        <h1>Offers for you</h1>
        <p>ONLY ON BEST SELLERS PRODUCT</p>
        <button>Check now</button>
      </div>
      <div className="Offers-right">
        <img src={exclusive_image} alt="Exclusive Offers" />
      </div>
    </section>
  )
}

export default Offers
