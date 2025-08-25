import React from 'react'
import { useCart } from './context/CartContext'

const UserCart = () => {
  const {cartItems, addTocart} = useCart()
  return (
    <div>
      {cartItems.map((item)=>{
        return(
          <div className="cart-section">
            <div className="cart-img">
              <img src={item.image} alt=''></img>
            </div>
            <div className="cart-details">
              <h3>
                {item.price}
                <h2>
                  {item.model}
                </h2>
              </h3>
            </div>
          </div>
        )
      })}
    </div>
  )
}

export default UserCart