import React, { useState, useEffect } from "react";

import "./Banner.css";


const baseSlidesData = [
  { src: "/imgcards/Call of Duty Black Ops 7.jpg", alt: "Call of Duty Black Ops 7" },
  { src: "/imgcards/CSGO.jpg", alt: "CSGO" },
  { src: "/imgcards/MegaBonk.jpg", alt: "MegaBonk" },
  { src: "/imgcards/Rainbow Six.avif", alt: "Rainbow Six" },
  { src: "/imgcards/Valorant.jpg", alt: "Valorant" },
  { src: "/imgcards/ARK.avif", alt: "ARK" },
];
  

const slidesData = [
    ...baseSlidesData,
    baseSlidesData[0] 
];

const Banner = () => {

  const [activeIndex, setActiveIndex] = useState(0);
  const totalSlides = slidesData.length; 

  useEffect(() => {
    const intervalId = setInterval(() => {
     
      const nextIndex = activeIndex + 1;
      setActiveIndex(nextIndex);


      if (nextIndex === totalSlides) {
        
        setTimeout(() => {
          setActiveIndex(0);
        }, 30); 
      }
    }, 3500);

    return () => clearInterval(intervalId);
  }, [activeIndex, totalSlides]); 

  return (
    <div className="banner">
      <section className="banner">
        {slidesData.map((slide, index) => (
          <img
            key={index} 
            src={slide.src}
            className={`banner-slide ${index === activeIndex ? "active" : ""}`}
            alt={slide.alt}
          />
        ))}

        <div className="banner-text">
          <h1>GameLore</h1>
          <p>Descubre la historia detrás de cada mundo</p>
        </div>
      </section>
    </div>
  );
};

export default Banner;