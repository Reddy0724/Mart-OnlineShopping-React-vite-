import React from 'react'
import { acData } from '../data/ac';

const Acs = () => {
  const firstFiveImages = acData.slice(0,5)
  return(
    <>
    <div className="proTitle">
    <h2> Ac's </h2>
    <div className="proSection">
      {
        firstFiveImages.map((item)=> {
          return(
            <div className="imgBox">
              <img className="proImage" src={item.image} alt=""></img>
            </div>
          )

        })
      }
    </div>
    </div>
  
    </>
  )
 
}

export default Acs;