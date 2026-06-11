import React, { useContext } from 'react'
import './ShopCategory.css'
import { ShopContext } from '../context/ShopContext'
import ProductItem from '../components/items/ProductItem'
import dropdown_icon from '../assets/Frontend_Assets/dropdown_icon.png'
import banner_mens from '../assets/Frontend_Assets/banner_mens.png'
import banner_women from '../assets/Frontend_Assets/banner_women.png'
import banner_kids from '../assets/Frontend_Assets/banner_kids.png'

const ShopCategory = (props) => {
  const { all_product } = useContext(ShopContext)
  const [displayProducts, setDisplayProducts] = React.useState(12)
  const [sortBy, setSortBy] = React.useState('default')

  const getBanner = () => {
    switch (props.category) {
      case 'men':
        return banner_mens
      case 'women':
        return banner_women
      case 'kid':
        return banner_kids
      default:
        return banner_mens
    }
  }

  const getTitle = () => {
    switch (props.category) {
      case 'men':
        return "MEN'S COLLECTION"
      case 'women':
        return "WOMEN'S COLLECTION"
      case 'kid':
        return "KIDS' COLLECTION"
      default:
        return "COLLECTION"
    }
  }

  let filteredProducts = all_product.filter((item) => item.category === props.category)

  const handleSort = (value) => {
    setSortBy(value)
    let sorted = [...filteredProducts]

    switch (value) {
      case 'price-low':
        sorted.sort((a, b) => a.new_price - b.new_price)
        break
      case 'price-high':
        sorted.sort((a, b) => b.new_price - a.new_price)
        break
      case 'newest':
        sorted.reverse()
        break
      default:
        break
    }

    setDisplayProducts(12)
    filteredProducts = sorted
  }

  return (
    <div className="shopcategory">
      <img className="shopcategory-banner" src={getBanner()} alt={props.category} />

      <div className="shopcategory-indexSort">
        <p>
          <span>Showing 1-{Math.min(displayProducts, filteredProducts.length)}</span> out of{' '}
          <span>{filteredProducts.length}</span> products
        </p>
        <div className="shopcategory-sort">
          <img src={dropdown_icon} alt="" />
          <select value={sortBy} onChange={(e) => handleSort(e.target.value)}>
            <option value="default">Sort by: Default</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
            <option value="newest">Newest First</option>
          </select>
        </div>
      </div>

      <div className="shopcategory-products">
        {filteredProducts.slice(0, displayProducts).map((item) => (
          <ProductItem
            key={item.id}
            id={item.id}
            name={item.name}
            image={item.image}
            new_price={item.new_price}
            old_price={item.old_price}
          />
        ))}
      </div>

      {displayProducts < filteredProducts.length && (
        <div className="shopcategory-loadmore">
          <button onClick={() => setDisplayProducts(displayProducts + 12)}>
            Explore More
          </button>
        </div>
      )}
    </div>
  )
}

export default ShopCategory
