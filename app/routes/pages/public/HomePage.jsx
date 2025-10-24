import React from 'react'
// import Outline from "../"
import "../styles/HomePage.css"
import StatsStrip from "~/component/general/StatsStrip";
const HomePage = () => {
  return (
    <div className='Home-container'>
        <div className='container'> 
             
            <div className='Home-imagesection'>
                            <div className='Home-main-image'><img src="/assest/images/libyaoutline.png" alt="" /></div>
                <div className='Home-outline-image'><img src="/assest/images/homemain.png" alt="" /></div>
                <div className='light'><img src="/assest/images/Ellipse 1.png" alt="" /></div>
                <div className='light1'><img src="/assest/images/Ellipse 1.png" alt="" /></div>
                <div className='light2'><img src="/assest/images/Ellipse 1.png" alt="" /></div>
                <div className='light3'><img src="/assest/images/Ellipse 1.png" alt="" /></div>
                {/* <div className='light4'><img src="/assest/images/Ellipse 1.png" alt="" /></div> */}
                <div className='light5'><img src="/assest/images/Ellipse 1.png" alt="" /></div>
                <div className='light6'><img src="/assest/images/Ellipse 1.png" alt="" /></div>

   <div className='Home-text'>Welcome to the Intellectual Property Support Center</div>
    <div className="stateStrip">
        <StatsStrip />
      </div>
               
           </div>
       
        </div>
    </div>
  )
}

export default HomePage