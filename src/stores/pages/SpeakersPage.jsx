import React from 'react'
import { speakerData } from '../data/speaker'
import Navbar from '../components/Navbar'

const SpeakersPage = () => {
  return (
  <>
  <Navbar />
  <div className="pageSection">
      {speakerData.map((item)=>{
        return(
          <div>
            <div className="pageImg">
              <img src={item.image}></img>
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

export default SpeakersPage