import React from 'react';
import { womanData } from '../data/woman';
import Navbar from '../components/Navbar';

const WomenPage = () => {
  return (
    <>
    < Navbar />
    <div className="pageSection">
      {womanData.map((item)=>{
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
  
   
  );
}

export default WomenPage;