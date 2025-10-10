// src/components/Explore/LongTrip.jsx
import React, { useState } from "react";
import "./Category.css"; // keep if you have styles, otherwise remove

const LongTrip = () => {
  const [selectedPlace, setSelectedPlace] = useState(null);
  const [formData, setFormData] = useState({ name: "", email: "", phone: "" });
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isSignUp, setIsSignUp] = useState(false);
  const [authData, setAuthData] = useState({ email: "", password: "", name: "" });

  const places = [
    {
      name: "Ladakh Ride",
      image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=800",
    },
    {
      name: "Goa Coastal Ride",
      image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800",
    },
    {
      name: "Rajasthan Desert Ride",
      image: "/assets/Rajastan.jpg", // update to your local import if needed
    },
    {
      name: "Kanyakumari to Kashmir",
      image: "/assets/Kashimir.jpg", // update to your local import if needed
    },
    {
      name: "Mumbai to Kerala Ride",
      image: "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?w=800",
    },
  ];

  const handleAuthChange = (e) => {
    setAuthData({ ...authData, [e.target.name]: e.target.value });
  };

  const handleAuthSubmit = (e) => {
    e.preventDefault();
    if (isSignUp) {
      if (!authData.name || !authData.email || !authData.password) {
        alert("Please fill all sign up fields.");
        return;
      }
    } else {
      if (!authData.email || !authData.password) {
        alert("Please enter email and password.");
        return;
      }
    }
    setIsLoggedIn(true);
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Here you can send formData to your backend
    console.log("Booking Details:", { ...formData, ride: selectedPlace });
    alert(`Booking submitted for ${selectedPlace}!`);
    setFormData({ name: "", email: "", phone: "" });
    setSelectedPlace(null);
    setIsSignUp(false);
  };

  return (
    <div className="category-page" style={{ padding: 20 }}>
      <h1 style={{ marginBottom: 16 }}>🛣️ Long Trip Destinations</h1>

      <div
        className="places-grid"
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: 16,
        }}
      >
        {places.map((place, index) => (
          <div
            key={index}
            className="place-card"
            style={{
              background: "#fff",
              borderRadius: 12,
              padding: 12,
              boxShadow: "0 6px 18px rgba(0,0,0,0.06)",
            }}
          >
            <img
              src={place.image}
              alt={place.name}
              style={{ width: "100%", height: 140, objectFit: "cover", borderRadius: 8 }}
            />
            <h3 style={{ marginTop: 10 }}>{place.name}</h3>
            <div style={{ marginTop: 6, color: "#e11d48", fontWeight: 600 }}>Rs: ₹4999 - ₹9999</div>
            <div style={{ marginTop: 10 }}>
              <button
                onClick={() => setSelectedPlace(place.name)}
                style={{
                  background: "#0056A8",
                  color: "#fff",
                  padding: "8px 12px",
                  borderRadius: 8,
                  border: "none",
                  cursor: "pointer",
                }}
              >
                Book Now
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Modal */}
      {selectedPlace && (
        <div
          className="modal-overlay"
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(0,0,0,0.5)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 1000,
          }}
        >
          <div
            className="modal-form"
            style={{
              background: "#fff",
              padding: 20,
              borderRadius: 10,
              width: "95%",
              maxWidth: 520,
              boxShadow: "0 10px 30px rgba(0,0,0,0.2)",
            }}
          >
            {!isLoggedIn ? (
              <>
                <h2 style={{ marginTop: 0 }}>{isSignUp ? "Sign Up" : "Sign In"} to Book: {selectedPlace}</h2>
                <form onSubmit={handleAuthSubmit}>
                  {isSignUp && (
                    <input
                      type="text"
                      name="name"
                      placeholder="Name"
                      value={authData.name}
                      onChange={handleAuthChange}
                      style={{ width: "100%", padding: 8, marginBottom: 8 }}
                      required
                    />
                  )}

                  <input
                    type="email"
                    name="email"
                    placeholder="Email"
                    value={authData.email}
                    onChange={handleAuthChange}
                    style={{ width: "100%", padding: 8, marginBottom: 8 }}
                    required
                  />

                  <input
                    type="password"
                    name="password"
                    placeholder="Password"
                    value={authData.password}
                    onChange={handleAuthChange}
                    style={{ width: "100%", padding: 8, marginBottom: 8 }}
                    required
                  />

                  <div style={{ display: "flex", gap: 8, marginTop: 8 }}>
                    <button
                      type="submit"
                      style={{
                        background: "#0056A8",
                        color: "#fff",
                        padding: "8px 12px",
                        borderRadius: 8,
                        border: "none",
                        cursor: "pointer",
                      }}
                    >
                      {isSignUp ? "Sign Up" : "Sign In"}
                    </button>

                    <button
                      type="button"
                      onClick={() => setSelectedPlace(null)}
                      style={{
                        background: "#e5e7eb",
                        padding: "8px 12px",
                        borderRadius: 8,
                        border: "none",
                        cursor: "pointer",
                      }}
                    >
                      Cancel
                    </button>
                  </div>
                </form>

                <p
                  style={{ marginTop: 10, color: "#0066cc", cursor: "pointer" }}
                  onClick={() => setIsSignUp(!isSignUp)}
                >
                  {isSignUp ? "Already have an account? Sign In" : "Don't have an account? Sign Up"}
                </p>
              </>
            ) : (
              <>
                <h2 style={{ marginTop: 0 }}>Book Your Ride: {selectedPlace}</h2>
                <form onSubmit={handleSubmit}>
                  <input
                    type="text"
                    name="name"
                    placeholder="Name"
                    value={formData.name}
                    onChange={handleChange}
                    style={{ width: "100%", padding: 8, marginBottom: 8 }}
                    required
                  />
                  <input
                    type="email"
                    name="email"
                    placeholder="Email"
                    value={formData.email}
                    onChange={handleChange}
                    style={{ width: "100%", padding: 8, marginBottom: 8 }}
                    required
                  />
                  <input
                    type="tel"
                    name="phone"
                    placeholder="Phone"
                    value={formData.phone}
                    onChange={handleChange}
                    style={{ width: "100%", padding: 8, marginBottom: 8 }}
                    required
                  />

                  <div style={{ display: "flex", gap: 8, marginTop: 8 }}>
                    <button
                      type="submit"
                      style={{
                        background: "#0056A8",
                        color: "#fff",
                        padding: "8px 12px",
                        borderRadius: 8,
                        border: "none",
                        cursor: "pointer",
                      }}
                    >
                      Submit
                    </button>

                    <button
                      type="button"
                      onClick={() => setSelectedPlace(null)}
                      style={{
                        background: "#e5e7eb",
                        padding: "8px 12px",
                        borderRadius: 8,
                        border: "none",
                        cursor: "pointer",
                      }}
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default LongTrip;
