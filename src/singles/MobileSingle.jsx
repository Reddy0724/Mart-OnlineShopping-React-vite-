import React from 'react';
import { mobileData } from '../stores/data/mobiles';
import { useParams } from 'react-router-dom';
import Navbar from '../stores/components/Navbar';

import { useCart } from '../stores/context/CartContext';


const MobileSingles = () => {
  const {id} = useParams();
  const {addToCart, cartItems} =useCart()
  const product = mobileData.find((item)=> item.id === id)
  
  return (
    <>
    <Navbar />
    <div className="ind-page">
    <div className="ind-image">
      <img src={product.image}></img>
    </div>
    <div className="ind-details space">
      <div className="ind-company">
        <h2>{product.company}</h2>
      </div>
    <div className="ind-model space">
      <h3>{product.model}</h3>
    </div>
    <div className="ind-price space">
      <h2>
        {product.price}
      </h2>
    </div>
    <div className="ind-des space">
      <p>
        {product.description}
      </p>
        </div>
        <button onClick={()=>addToCart(product)}>Add To Cart</button>

     </div>
   </div>
    </>

  
  )
}

export default MobileSingles;