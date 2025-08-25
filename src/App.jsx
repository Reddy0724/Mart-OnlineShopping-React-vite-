import React from 'react';
import './App.css'
import LandingPage from './stores/pages/LandingPage';
import { Routes, Route } from 'react-router-dom';
import Kitchen from './stores/components/Kitchen';
import MobilePage from './stores/pages/MobilePage';
import ComputersPage from './stores/pages/ComputersPage';
import WatchesPage from './stores/pages/WatchesPage';
import MenPage from './stores/pages/MenPage';
import WomenPage from './stores/pages/WomenPage';
import FurniturePage from './stores/pages/FurniturePage';
import AcPage from './stores/pages/AcPage';
import KitchenPage from './stores/pages/KitchenPage';
import SpeakersPage from './stores/pages/SpeakersPage';
import TvPage from './stores/pages/TvPage';
import MobileSingle from './singles/MobileSingle';
import UserCart from './stores/UserCart';



const App = () => {
  return (
    <div>
      <Routes >
        <Route path='/' element= { < LandingPage />}/>
        <Route path='/mobiles' element ={<MobilePage />} />
        <Route path='/computers' element= {<ComputersPage />}/>  
        <Route path='/watches' element= {<WatchesPage />}/>  
        <Route path="/men's" element={<MenPage />} />
        <Route path="/woman's" element={<WomenPage />} />
        <Route path="/furniture" element={<FurniturePage />}/>
        <Route  path="/ac's" element={<AcPage />}/>
        <Route path ="/kitchen" element={< KitchenPage />} />
        <Route  path="/speakers" element={< SpeakersPage />}/> 
        <Route  path="/tv's" element={ < TvPage />}/>
           <Route path="/mobiles/:id" element={<MobileSingle />} />

        <Route  path="/cart" element = {<UserCart />}/>
     
      </Routes>
   
     
    </div>
  )
}

export default App;
