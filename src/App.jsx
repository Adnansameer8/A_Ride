// src/App.jsx
import React from "react";
import { Routes, Route } from "react-router-dom";
import Front from "./components/Front";
import About from "./components/About";
import LongTrip from "./components/Explore/LongTrip";
// import OffRoading from "./components/Explore/OffRoading";

const App = () => {
  return (
    <Routes>
      {/* Home Page */}
      <Route path="/" element={<Front />} />

      {/* About Page */}
      <Route path="/about" element={<About />} />

      {/* Explore Pages */}
      <Route path="/explore/long-trip" element={<LongTrip />} />
      {/* <Route path="/explore/off-roading" element={<OffRoading />} /> */}
    </Routes>
  );
};

export default App;
