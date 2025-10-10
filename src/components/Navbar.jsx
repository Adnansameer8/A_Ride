import React from "react";
import { NavLink } from "react-router-dom";
import logo from "../assets/logo.png";

const Navbar = () => {
  return (
    <div className="w-full flex items-center justify-around bg-white shadow-md h-16 px-6 sticky top-0 z-50">
      {/* Logo (Left Side) */}
      <div className="flex items-center justify-center h-16">
        <img src={logo} alt="Logo" className="w-40 h-10" />
      </div>

      {/* Navbar Links */}
      <div className="flex font-nav items-center gap-6">
        <NavLink
          to="/"
          end
          className="text-gray-800 font-extrabold relative after:block after:h-[2px] after:bg-orange-500 after:w-0 after:transition-all after:duration-300 hover:after:w-full"
        >
          Home
        </NavLink>
        <NavLink
          to="/about"
          className="text-gray-800 font-extrabold relative after:block after:h-[2px] after:bg-orange-500 after:w-0 after:transition-all after:duration-300 hover:after:w-full"
        >
          About Us
        </NavLink>
        <NavLink
          to="/explore"
          className="text-gray-800 font-extrabold relative after:block after:h-[2px] after:bg-orange-500 after:w-0 after:transition-all after:duration-300 hover:after:w-full"
        >
          Explore
        </NavLink>
        <NavLink
          to="/services"
          className="text-gray-800 font-extrabold relative after:block after:h-[2px] after:bg-orange-500 after:w-0 after:transition-all after:duration-300 hover:after:w-full"
        >
          Services
        </NavLink>
        <NavLink
          to="/contact"
          className="text-gray-800 font-extrabold relative after:block after:h-[2px] after:bg-orange-500 after:w-0 after:transition-all after:duration-300 hover:after:w-full"
        >
          Contact
        </NavLink>
      </div>
    </div>
  );
};

export default Navbar;
