import React, { useEffect, useState } from "react";
 import video1 from "../../assets/video1.mp4";// replace with .mp4 if you have a real video
import image1 from "../../assets/image1.jpg";
import image2 from "../../assets/image2.png";
import image3 from "../../assets/image3.jpg";
import play_icon from "../../assets/play_icon.png";
import pause_icon from "../../assets/pause_icon.png";
import "/src/components/Hero/Home.css";

const Home = () => {
  const [heroCount, setHeroCount] = useState(0);
  const [playStatus, setPlayStatus] = useState(false);

  useEffect(() => {
    if (!playStatus) {
      const interval = setInterval(() => {
        setHeroCount((count) => (count === 2 ? 0 : count + 1));
      }, 5000);
      return () => clearInterval(interval);
    }
  }, [playStatus]);

  return (
    <div className="home-container justify-center items-center">
      <div className="home-background">
        {playStatus ? (
          <video className="home-bg-media fade-in" autoPlay loop muted>
            <source src={video1} type="video/mp4" />
          </video>
        ) : heroCount === 0 ? (
          <img src={image1} className="home-bg-media fade-in" alt="image1" />
        ) : heroCount === 1 ? (
          <img src={image2} className="home-bg-media fade-in" alt="image2" />
        ) : (
          <img src={image3} className="home-bg-media fade-in" alt="image3" />
        )}

        {/* Play / Pause Button */}
          <div className="Expore">
            <h3>Explore Us</h3>
                  <div className="play-button" onClick={() => setPlayStatus(!playStatus)}>
          <img
            src={playStatus ? pause_icon : play_icon}
            alt="toggle-video"
            className="play-icon"
          />
        </div>
          </div>
      </div>
    </div>
  );
};

export default Home;
