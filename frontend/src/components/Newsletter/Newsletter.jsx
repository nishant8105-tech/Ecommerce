import React, { useState } from 'react'
import './Newsletter.css'

const Newsletter = () => {

  const [button, setButton] = useState(false)
  return (
    <div className="Newsletter">
      <h1>Get Exclusive Offers On Your Email</h1>
      <p>Subscribe to our newsletter and stay updated</p>
      <div>
        <input type="email" placeholder='Your email id' />
        <button
          className={button ? 'subscribed' : ''}
          onClick={() => setButton(!button)}
        >
          {button ? 'Subscribed' : 'Subscribe'}
        </button>
      </div>
    </div>
  )
}

export default Newsletter