import React, { useContext } from 'react'
import './Product.css'
import { useParams } from 'react-router-dom'
import { ShopContext } from '../context/ShopContext'
import Breadcrums from '../Breadcrums/Breadcrums'
import ProductItem from '../components/items/ProductItem'
import star_icon from '../assets/Frontend_Assets/star_icon.png'
import star_dull_icon from '../assets/Frontend_Assets/star_dull_icon.png'
import DesciptionBox from '../Description/DesciptionBox'

const Product = () => {
  const { ProductId } = useParams()
  const { all_product, addToCart } = useContext(ShopContext)
  const [selectedSize, setSelectedSize] = React.useState('M')
  const product = all_product.find((e) => e.id === Number(ProductId))

  if (!product) {
    return <div className="product-error">Product not found</div>
  }

  const relatedProducts = all_product.filter(
    (item) => item.category === product.category && item.id !== product.id
  ).slice(0, 4)

  return (
    <>
      <div className="product">
        <Breadcrums product={product} />

        <div className="productdisplay">
          <div className="productdisplay-left">
            <div className="productdisplay-main-img">
              <img src={product.image} alt={product.name} />
            </div>
          </div>

          <div className="productdisplay-right">
            <h1>{product.name}</h1>

            <div className="productdisplay-star">
              <img src={star_icon} alt="star" />
              <img src={star_icon} alt="star" />
              <img src={star_icon} alt="star" />
              <img src={star_icon} alt="star" />
              <img src={star_dull_icon} alt="star" />
              <p>(122 reviews)</p>
            </div>

            <div className="productdisplay-prices">
              <div className="productdisplay-old-price">${product.old_price}</div>
              <div className="productdisplay-new-price">${product.new_price}</div>
            </div>

            <div className="productdisplay-description">
              <p>
                A lightweight, usually knitted, pullover shirt, close-fitting and with a round neckline and short sleeves, worn as an undershirt or outer garment. Discover the perfect blend of comfort and style with our premium collection.
              </p>
            </div>

            <div className="productdisplay-size">
              <h2>Select Size</h2>
              <div className="productdisplay-sizes">
                {['S', 'M', 'L', 'XL', 'XXL'].map((size) => (
                  <button
                    key={size}
                    className={selectedSize === size ? 'active' : ''}
                    onClick={() => setSelectedSize(size)}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            <button
              className="productdisplay-addtocart"
              onClick={() => addToCart(product.id)}
            >
              ADD TO CART
            </button>

            <p className="productdisplay-category">
              <span>Category:</span> {product.category.toUpperCase()}, T-Shirt, Crop Top
            </p>
            <p className="productdisplay-tags">
              <span>Tags:</span> Modern, Latest
            </p>
          </div>
        </div>

        <div className="productdisplay-reviews">
          <div className="reviews-tabs">
            <button className="active">Reviews (122)</button>
            <button>Specifications</button>
            <button>Shipping Info</button>
          </div>
          <p>
            These are high-quality products with excellent durability. Perfect for everyday wear. Highly recommended!
          </p>
        </div>

        <div className="productdisplay-related">
          <h2>Related Products</h2>
          <div className="relatedproducts">
            {relatedProducts.map((item) => (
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
        </div>
      </div>
      <DesciptionBox />
    </>
  )
}

export default Product
