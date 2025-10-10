import React from 'react';
import './Front.css';
import Navbar from './Navbar';
import About from './About';
import Explore from './Explore/Explore';
import Home from '../components/Hero/Home';
import { FaWhatsapp } from "react-icons/fa";
import Services from './Services/Services';
// import ServicesFront from './Services/ServicesFront'


const Front = () => {
  return (
    <div className="min-h-screen flex flex-col">
     
      <Navbar />

      {/* Hero Section */}
      <Home />

      {/* About Section */}
      <div>
        <About />
      </div>
    
      {/* WhatsApp Floating Button */}
<div className="watsapp fixed bottom-5 left-5 z-50  bg-green-500 rounded-full p-5">
  <a
    href="https://wa.me/919019663341"
    target="_blank"
    rel="noopener noreferrer"
    className="transition-transform transform hover:scale-110"
  >
    <FaWhatsapp size={55} color="#ffffffff" />
  </a>
</div>


      {/* Explore Section */}
      <div>
        <Explore />
      </div>

        <div>
        <Services />
        {/* <ServicesFront/> */}
        <h2 className='text-center text-red-700'>⚠️⚠️⚠️ Guys this project is under process if u find any issues dont be panic i am there for you ⚠️⚠️⚠️</h2>
      </div>

      {/* Footer */}
      <div className="footersvg relative w-full">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 1440 320"
          className="w-full"
        >
          <path
            fill="#bfbfbfff"
            fillOpacity="1.9"
            d="M0,64L48,90.7C96,117,192,171,288,202.7C384,235,480,245,576,213.3C672,181,768,107,864,106.7C960,107,1056,181,1152,197.3C1248,213,1344,171,1392,149.3L1440,128L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"
          />
        </svg>
        <p className="absolute bottom-2 w-full text-center text-sm text-gray-700">
          © {new Date().getFullYear()} A-Ride. All rights reserved.
        </p>
      </div>
    </div>
  );
};

export default Front;
