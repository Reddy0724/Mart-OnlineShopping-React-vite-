import React from 'react'
import { menData } from '../data/men'
import Navbar from '../components/Navbar'

const MenPage = () => {
  return (
    <>
    <Navbar />
    <div className="pageSection">
      {menData.map((item)=>{
        return(
          <div>
          
          <div className='pageImg'>
            <img src={item.image} alt=""></img>
          </div>
          <div className="proModel">
            {item.brand}, {item.model}
            
            </div>
       </div>
        )
      })}
    </div>
    </>
 
  )
}

export default MenPage;