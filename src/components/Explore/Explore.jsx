import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Explore.css';

const Explore = () => {
  const navigate = useNavigate();

  return (
    <div className="explore">
      <h1 className="text-3xl font-bold text-center mb-2">Explore Our Rides</h1>
      <p className="text-center text-gray-700 mb-6">
        Choose your adventure – whether it’s a long scenic trip or an off-road thrill!
      </p>

      <div className="explore-categories flex flex-col md:flex-row gap-6 justify-center">
        {/* Long Trip Card */}
        <div
          className="category-card1 cursor-pointer p-4 rounded-2xl shadow-md hover:shadow-lg transition"
          onClick={() => navigate('/explore/long-trip')}
        >
          <div className="flex justify-center">
            <img
              src="https://png.pngtree.com/png-vector/20250415/ourmid/pngtree-red-sport-bike-rider-for-fast-paced-motorcycle-adventure-png-image_15979784.png"
              alt="Long Trip"
              className="h-50 w-50 object-cover rounded-lg"
            />
          </div>
          <h2 className="font-serif text-2xl font-bold text-center mt-2">Long Trip</h2>
          <br />
          <p className="text-center text-gray-600 mt-2">
            Plan a journey across scenic highways and peaceful routes.
          </p>
        </div>

        {/* Off-Roading Card */}
        <div
          className="category-card2 cursor-pointer p-4 rounded-2xl shadow-md hover:shadow-lg transition"
          onClick={() => navigate('/explore/off-roading')}
        >
          <div className="flex justify-center">
            <img
              src="https://i.etsystatic.com/31259695/r/il/f78066/4848337041/il_fullxfull.4848337041_7fd6.jpg"
              alt="Off-Roading"
              className="h-50 w-50 object-cover rounded-lg"
            />
          </div>
          <h2 className="font-serif text-2xl font-bold text-center mt-2">
            Adventurous Off-Roading
          </h2>
          <p className="text-center text-gray-600 mt-2">
            Challenge yourself with dirt tracks, mountains, and adventure rides.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Explore;
