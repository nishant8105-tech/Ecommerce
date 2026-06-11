import React, { createContext, useState, useEffect } from 'react'
import all_product_static from '../assets/Frontend_Assets/all_product'

export const ShopContext = createContext(null)

const BACKEND_URL = `http://${window.location.hostname}:4000`;

const ShopContextProvider = (props) => {

  const [all_product, setAll_product] = useState(all_product_static);
  const [cartItems, setCartItems] = useState({})

  const fetchProducts = async () => {
    try {
      await fetch(`${BACKEND_URL}/allproducts`)
        .then((res) => res.json())
        .then((data) => {
          const mappedData = data.map((item) => {
            let img = item.imageurl || item.image;
            if (img && img.includes('localhost:4000')) {
              img = img.replace('localhost:4000', `${window.location.hostname}:4000`);
            }
            return {
              ...item,
              image: img
            };
          })
          
          const databaseIds = new Set(mappedData.map(item => item.id));
          const mergedData = [
            ...mappedData,
            ...all_product_static.filter(item => !databaseIds.has(item.id))
          ];
          mergedData.sort((a, b) => a.id - b.id);
          setAll_product(mergedData)
        })
    } catch (error) {
      console.error("Failed to fetch products from backend, falling back to static mock data:", error);
      setAll_product(all_product_static);
    }
  }

  useEffect(() => {
    fetchProducts();
    if (localStorage.getItem('auth-token')) {
      fetch(`${BACKEND_URL}/getcart`, {
        method: 'POST',
        headers: {
          Accept: 'application/json',
          'auth-token': `${localStorage.getItem('auth-token')}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({}),
      })
      .then((response) => response.json())
      .then((data) => setCartItems(data));
    }
  }, [])

  const addToCart = (itemId) => {
    setCartItems((prev) => ({
      ...prev,
      [itemId]: (prev[itemId] || 0) + 1
    }))
    if (localStorage.getItem('auth-token')) {
      fetch(`${BACKEND_URL}/addtocart`, {
        method: 'POST',
        headers: {
          Accept: 'application/json',
          'auth-token': `${localStorage.getItem('auth-token')}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ "itemId": itemId }),
      })
      .then((response) => response.json())
      .then((data) => console.log(data));
    }
  }

  const removeFromCart = (itemId) => {
    setCartItems((prev) => {
      const newCart = { ...prev }
      if (newCart[itemId] > 1) {
        newCart[itemId] -= 1
      } else {
        delete newCart[itemId]
      }
      return newCart
    })
    if (localStorage.getItem('auth-token')) {
      fetch(`${BACKEND_URL}/removefromcart`, {
        method: 'POST',
        headers: {
          Accept: 'application/json',
          'auth-token': `${localStorage.getItem('auth-token')}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ "itemId": itemId }),
      })
      .then((response) => response.json())
      .then((data) => console.log(data));
    }
  }

  const getTotalCartAmount = () => {
    let totalAmount = 0
    for (const item in cartItems) {
      let itemInfo = all_product.find((product) => product.id === Number(item))
      if (itemInfo) {
        totalAmount += itemInfo.new_price * cartItems[item]
      }
    }
    return totalAmount
  }

  const getTotalCartItems = () => {
    let totalItems = 0
    for (const item in cartItems) {
      totalItems += cartItems[item]
    }
    return totalItems
  }

  const contextValue = {
    all_product,
    cartItems,
    addToCart,
    removeFromCart,
    getTotalCartAmount,
    getTotalCartItems
  }

  return (
    <ShopContext.Provider value={contextValue}>
      {props.children}
    </ShopContext.Provider>
  )
}

export default ShopContextProvider
