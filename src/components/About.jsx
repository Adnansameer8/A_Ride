import React from 'react';
import './About.css';
import Bikesvg from '../assets/Bikesvg.svg';
import Why from '../assets/Why.png';
import Navbar from '../components/Navbar'

const About = () => {
  return (
    
    <div className="main" id="#about-us">
      
      <div className="about-container">
        {/* Page Title */}
        <h1 className="about-title">About Us</h1>

        {/* Section A */}
        <div className="a">
          <div className="a1 h-120 w-120">
            <p>
              Welcome to <span>A-RIDE</span>, your trusted companion for exploring the thrill of motorcycling.  
              Our mission is to unite riders from all walks of life and create unforgettable experiences—whether it’s  
              through long road trips, exciting off-road adventures, or simply sharing the love of two wheels.
            </p>

            <p>
              At A-RIDE, we believe that riding is not just about reaching a destination,  
              but about embracing the journey, the freedom, and the community along the way.  
              That’s why we focus on <strong>safety</strong>, <strong>passion</strong>, and <strong>connection</strong>,  
              offering riders a platform to connect, share tips, and discover new routes together.
            </p>
          </div>

          <div className="a2">
            <img src={Bikesvg} alt="Bike Illustration" />
          </div>
        </div>

        {/* Section B */}
        <div className="b">
          <div className="b1">
            <img src={Why} alt="Why Choose Us" />
          </div>
          <div className="b2">
            <h2>Why Choose Us?</h2>
            <ul>
              <li> <strong>Experienced Rider Community:</strong> Learn from seasoned bikers, share your experiences, and find riding buddies who match your pace.</li>
              <li> <strong>Explore Stunning Routes & Destinations:</strong> Access curated ride plans, scenic trails, and hidden gems perfect for every type of rider.</li>
              <li> <strong>Reliable Support & Services:</strong> Get quick access to service stations, repair tips, and trusted partners wherever you ride.</li>
              <li> <strong>A Family of Passionate Bikers:</strong> Join a welcoming community that celebrates every ride, every milestone, and every adventure you take.</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
