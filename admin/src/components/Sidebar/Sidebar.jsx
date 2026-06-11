import './Sidebar.css' 
import { NavLink } from 'react-router-dom'
import add_product_icon from '../../assets/Admin_Assets/Product_Cart.svg'
import list_product_icon from '../../assets/Admin_Assets/Product_list_icon.svg'

const Sidebar = () => {
  return (
    <div className="sidebar">
      <NavLink 
        to="/addproduct" 
        className={({ isActive }) => `sidebar-item ${isActive ? 'active' : ''}`}
      >
        <img src={add_product_icon} alt="Add Product" />
        <span>Add Product</span>
      </NavLink>
      
      <NavLink 
        to="/listproduct" 
        className={({ isActive }) => `sidebar-item ${isActive ? 'active' : ''}`}
      >
        <img src={list_product_icon} alt="Product List" />
        <span>Product List</span>
      </NavLink>
    </div>
  )
}

export default Sidebar