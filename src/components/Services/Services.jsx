// src/components/Services/Services.jsx
import React, { useEffect, useRef, useState } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import "leaflet-routing-machine/dist/leaflet-routing-machine.css";
import "leaflet-routing-machine";

// fix icon paths
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png",
  iconUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png",
  shadowUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png",
});

const FIXED_LOCATION = { lat: 12.89806, lng: 77.61442 };
const AVG_SPEED_KMPH = 40; // 40 km/h => 40 km = 1 hour

function formatTimeFromSeconds(seconds) {
  if (typeof seconds !== "number" || Number.isNaN(seconds)) return "N/A";
  const totalMinutes = Math.ceil(seconds / 60);
  if (totalMinutes < 60) return `${totalMinutes} min`;
  const hours = Math.floor(totalMinutes / 60);
  const mins = totalMinutes % 60;
  return mins === 0 ? `${hours} h` : `${hours} h ${mins} min`;
}

export default function Services() {
  const [coords, setCoords] = useState(null);
  const [loadingLocation, setLoadingLocation] = useState(true);
  const [routeInfo, setRouteInfo] = useState(null);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [bikeNumber, setBikeNumber] = useState(""); // ✅ new state
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [error, setError] = useState("");
  const [routeError, setRouteError] = useState("");

  const mapRef = useRef(null);
  const routingRef = useRef(null);

  const acquireLocation = async () => {
    setLoadingLocation(true);
    setRouteError("");
    const getGPS = () =>
      new Promise((resolve, reject) => {
        if (!navigator.geolocation) return reject(new Error("Geolocation not supported"));
        navigator.geolocation.getCurrentPosition(
          (pos) =>
            resolve({
              lat: pos.coords.latitude,
              lng: pos.coords.longitude,
              accuracy: pos.coords.accuracy,
              source: "gps",
            }),
          (err) => reject(err),
          { enableHighAccuracy: true, timeout: 12000, maximumAge: 0 }
        );
      });

    try {
      const gps = await getGPS();
      setCoords(gps);
    } catch (gpsErr) {
      console.warn("GPS failed:", gpsErr);
      try {
        const r = await fetch("https://ipapi.co/json/");
        const data = await r.json();
        if (data && data.latitude && data.longitude) {
          setCoords({
            lat: Number(data.latitude),
            lng: Number(data.longitude),
            source: "ip",
          });
        } else {
          throw new Error("IP API returned no lat/lng");
        }
      } catch (ipErr) {
        console.error("IP fallback failed:", ipErr);
        setCoords({ lat: 12.9716, lng: 77.5946, source: "default" }); // Bangalore center
      }
    } finally {
      setLoadingLocation(false);
    }
  };

  useEffect(() => {
    acquireLocation();
  }, []);

  useEffect(() => {
    if (!coords) return;
    if (typeof L === "undefined") {
      console.error("Leaflet not loaded");
      return;
    }

    if (mapRef.current) {
      try {
        mapRef.current.remove();
      } catch {}
      mapRef.current = null;
      routingRef.current = null;
      setRouteInfo(null);
    }

    const map = L.map("map", { preferCanvas: true }).setView([coords.lat, coords.lng], 13);
    mapRef.current = map;

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: "&copy; OpenStreetMap contributors",
    }).addTo(map);

    L.marker([coords.lat, coords.lng]).addTo(map).bindPopup("You are here").openPopup();
    L.marker([FIXED_LOCATION.lat, FIXED_LOCATION.lng])
      .addTo(map)
      .bindPopup("Our Service Location");

    setRouteInfo(null);
    setRouteError("");

    const router = L.Routing.osrmv1({
      serviceUrl: "https://router.project-osrm.org/route/v1",
      profile: "driving",
    });

    const control = L.Routing.control({
      router,
      waypoints: [L.latLng(coords.lat, coords.lng), L.latLng(FIXED_LOCATION.lat, FIXED_LOCATION.lng)],
      lineOptions: { styles: [{ color: "#DC2626", weight: 5 }] },
      addWaypoints: false,
      routeWhileDragging: false,
      fitSelectedRoutes: true,
      showAlternatives: false,
    })
      .on("routesfound", function (e) {
        try {
          const summary = e?.routes?.[0]?.summary;
          if (!summary) throw new Error("No summary from route");

          const totalDistanceMeters = Number(summary.totalDistance);
          const totalTimeSeconds = Number(summary.totalTime);

          const distanceKm = totalDistanceMeters / 1000;
          const estimateSeconds = (distanceKm / AVG_SPEED_KMPH) * 3600;

          let usedSeconds = estimateSeconds;
          let usedSource = "estimate";

          if (Number.isFinite(totalTimeSeconds) && totalTimeSeconds > 0) {
            const ratio = totalTimeSeconds / estimateSeconds;
            if (ratio >= 0.7 && ratio <= 1.3) {
              usedSeconds = totalTimeSeconds;
              usedSource = "router";
            }
          }

          const roundedDistance = Number(distanceKm.toFixed(2));
          const roundedUsedSeconds = Math.round(usedSeconds);
          const roundedRouterSeconds = Number.isFinite(totalTimeSeconds) ? Math.round(totalTimeSeconds) : null;
          const roundedEstimateSeconds = Math.round(estimateSeconds);

          setRouteInfo({
            distanceKm: roundedDistance,
            usedSeconds: roundedUsedSeconds,
            usedSource,
            routerSeconds: roundedRouterSeconds,
            estimateSeconds: roundedEstimateSeconds,
            formatted: formatTimeFromSeconds(roundedUsedSeconds),
            routerFormatted: roundedRouterSeconds ? formatTimeFromSeconds(roundedRouterSeconds) : null,
            estimateFormatted: formatTimeFromSeconds(roundedEstimateSeconds),
          });
        } catch (err) {
          console.error("Error parsing routesfound:", err);
          setRouteError("Unable to parse route results.");
        }
      })
      .on("routingerror", function (err) {
        console.error("Routing error:", err);
        setRouteError("Routing failed. Showing distance-based estimate.");
        const approxDistanceKm =
          mapRef.current && coords
            ? (mapRef.current.distance([coords.lat, coords.lng], [FIXED_LOCATION.lat, FIXED_LOCATION.lng]) / 1000).toFixed(2)
            : 0;
        const distKm = Number(approxDistanceKm);
        const estimateSeconds = (distKm / AVG_SPEED_KMPH) * 3600;
        setRouteInfo({
          distanceKm: distKm,
          usedSeconds: Math.round(estimateSeconds),
          usedSource: "estimate",
          routerSeconds: null,
          estimateSeconds: Math.round(estimateSeconds),
          formatted: formatTimeFromSeconds(Math.round(estimateSeconds)),
          routerFormatted: null,
          estimateFormatted: formatTimeFromSeconds(Math.round(estimateSeconds)),
        });
      })
      .addTo(map);

    routingRef.current = control;

    return () => {
      try {
        if (routingRef.current) routingRef.current.remove();
        if (mapRef.current) mapRef.current.remove();
      } catch {}
    };
  }, [coords]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!acceptedTerms) {
      setError("Please accept Terms & Conditions");
      return;
    }
    setError("");
    alert(
      `Booking confirmed for ${name} (${phone}) — Bike: ${bikeNumber} — ETA: ${
        routeInfo?.formatted ?? "N/A"
      }`
    );
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center py-10 px-6">
      <div className="max-w-5xl w-full text-center mb-8">
        <h1 className="text-4xl font-extrabold">Book Your Bike Services</h1>
        <p className="text-gray-600 mt-2">Check Your Current Location Status Before Click The Confirm Booking</p>
      </div>

      <div className="w-full max-w-4xl bg-white rounded-3xl shadow-2xl p-6">
        <div className="flex justify-between items-center mb-4">
          <div>
            <h2 className="text-2xl font-semibold">Book your Services</h2>
            <p className="text-sm text-gray-500">Location source: {coords?.source ?? "…"}</p>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={acquireLocation}
              className="px-3 py-2 bg-blue-600 text-white rounded-md text-sm hover:bg-blue-700"
            >
              Retry Location
            </button>
            <span className="text-xs text-gray-400">Ensure HTTPS for best GPS accuracy</span>
          </div>
        </div>

        <div id="map" className="w-900px h-70 rounded-xl overflow-hidden shadow-lg border border-gray-200 mb-6 relative">
          {loadingLocation && (
            <div className="absolute inset-0 flex items-center justify-center bg-white/60 z-10">
              <div className="text-sm text-gray-700">Fetching location...</div>
            </div>
          )}
        </div>

        <div className="mb-6">
          {routeError && <div className="text-sm text-red-500 mb-2">{routeError}</div>}
          {routeInfo ? (
            <div className="bg-gray-50 rounded-xl p-4 flex flex-col sm:flex-row justify-between gap-6 items-center">
              <div className="text-center sm:text-left">
                <div className="text-xs text-gray-500">Distance</div>
                <div className="text-lg font-semibold text-red-600">{routeInfo.distanceKm} km</div>
              </div>
              <div className="text-center sm:text-right">
                <div className="text-xs text-gray-500">Estimated Time</div>
                <div className="text-lg font-semibold text-red-600">{routeInfo.formatted}</div>
                <div className="text-xs text-gray-400 mt-1">
                  {routeInfo.usedSource === "router"
                    ? `Based on routing (${routeInfo.routerFormatted})`
                    : `Distance-based estimate (${routeInfo.estimateFormatted})`}
                </div>
              </div>
            </div>
          ) : (
            <div className="text-center text-gray-500">Calculating route & ETA…</div>
          )}
        </div>

       {/* booking form */}
<form onSubmit={handleSubmit}>
  <div className="flex flex-col gap-4 items-center mx-auto">
    {/* Name input */}
    <input
      value={name}
      onChange={(e) => setName(e.target.value)}
      placeholder="Enter Your Name"
      className="border-2 border-black-50 px-4 py-3 rounded-xl w-[290px] focus:ring-3 focus:ring-red-600 outline-none text-center"
      required
    />

    {/* Phone input */}
    <input
      value={phone}
      onChange={(e) => setPhone(e.target.value)}
      placeholder="Enter Phone Number"
      className="border-2 border-black-50 px-4 py-3 rounded-xl w-[290px] focus:ring-3 focus:ring-red-600 outline-none text-center"
      required
    />

    {/* Bike number input */}
    <input
      value={bikeNumber}
      onChange={(e) => setBikeNumber(e.target.value)}
      placeholder="Enter Bike Number"
      className="border-2 border-black-50 px-4 py-3 rounded-xl w-[290px] focus:ring-3 focus:ring-red-600 outline-none text-center"
      required
    />

    {/* Terms checkbox */}
    <div className="flex items-center gap-2">
      <input
        type="checkbox"
        checked={acceptedTerms}
        onChange={(e) => {
          setAcceptedTerms(e.target.checked);
          if (e.target.checked) setError("");
        }}
        className="h-4 w-4 text-red-600"
      />
      <div className="text-xs text-gray-700 text-center">
        I agree to{" "}
        <a
          href="/Terms.html"
          target="_blank"
          rel="noopener noreferrer"
          className="text-red-600 underline"
        >
          Terms & Conditions
        </a>
      </div>
    </div>

    {/* Error message */}
    {error && <div className="text-xs text-red-500">{error}</div>}

    {/* Submit button */}
    <button
      type="submit"
      disabled={!acceptedTerms}
      className={`w-[280px] py-4 rounded-xl text-white text-sm h-8 font-semibold ${
        acceptedTerms
          ? "bg-red-500 hover:bg-red-600"
          : "bg-gray-300 cursor-not-allowed"
      }`}
    >
      Confirm Booking
    </button>
  </div>
</form>

      </div>
    </div>
  );
}
