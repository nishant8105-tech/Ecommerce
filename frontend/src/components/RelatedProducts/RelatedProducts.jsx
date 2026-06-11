import React from 'react'
import './RelatedProducts.css'
import data from "../../assets/Frontend_Assets/data"
import Item from '../items/Items'
import data_product from '../../assets/Frontend_Assets/data'

const RelatedProducts = () => {
  return (
    <div className="RelatedProducts">
      <h1>Related Products</h1>
      <hr />
      <div className="RelatedProducts-items">
        {
          data_product.map((item,i)=>{
            return <Item key={i} id={item.id} name={item.name} image={item.image} new_price={item.new_price} old_price={item.old_price}/>
          })
        }
      </div>
    </div>
  )
}

export default RelatedProducts