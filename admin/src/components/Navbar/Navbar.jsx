import './Navbar.css'
import navlogo from '../../assets/Admin_Assets/nav-logo.svg'
import navprofile from '../../assets/Admin_Assets/nav-profile.svg'

const Navbar = () => {
  return (
    <div className="navbar">
      <img src={navlogo} alt="Logo" className="nav-logo" />
      <img src={navprofile} alt="Profile" className="nav-profile" />
      
    </div>
  )
}

export default Navbar