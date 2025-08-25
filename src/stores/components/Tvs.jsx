import React from 'react'
import { tvData } from '../data/tv';

const Tvs = () => {
  const firstFiveImages = tvData.slice(0,5);

  return (
    <>
    <div className="proTitle">
    <h2>Tv's </h2>
    <div className="proSection">
      {firstFiveImages.map((item)=>{
        return(
          <div className="imgBox">
            <img className='proImage' src={item.image}>
            </img>
          </div>
        )
      })}
    </div>
    </div>
   
    </>
   
  )
}

export default Tvs