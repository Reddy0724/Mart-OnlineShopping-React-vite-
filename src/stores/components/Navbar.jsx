import React from 'react'
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const Navbar = () => {
  const {cartItems} = useCart()
  return (
  <>
    <div className="navSection">
      <div className="title">
        <h2>E-Mart</h2>
      </div>
      <div className="search">
        <input type="text" placeholder ='Search...'/>
      </div>
      <div className="user">
        <div className="user-details">
          SignIn/SignUp
        </div>
         <Link to="/cart">
         <div className="cart">
         Cart 
            <span>
            {cartItems.length}
            </span>
           
        </div> </Link>
      </div>
    </div>

  <div className="subMenu">
    <ul>
      <Link to="/mobiles">
          <li>Mobiles</li>
      </Link>
      <Link to="/computers">
          <li>Computers</li>
      </Link>
      <Link to="/watches">
          <li>Watches</li>
      </Link>
      <Link to="/men's">
          <li>Men Fashion</li>
      </Link>
      <Link to="/woman's">
          <li>Woman Dressing</li>
      </Link>
      <Link to="/furniture">
          <li>Furniture</li>
      </Link>
      <Link to="/ac's">
          <li>Ac's</li>
      </Link>
      <Link to="/kitchen">
          <li>Kitchen</li>
      </Link>
      <Link to="/speakers">
          <li>Speakers</li> 
      </Link>
      <Link to="/tv's">
          <li>TV's</li>
      </Link>  
      
    </ul>
  </div>

  </>
  );
};

export default Navbar;