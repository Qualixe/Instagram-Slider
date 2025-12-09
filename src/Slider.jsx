import { useState, useEffect } from "react";
import "./Slider.css";

import img1 from "./assets/instagram-img (1).jpg";
import img2 from "./assets/instagram-img (2).jpg";
import img3 from "./assets/instagram-img (3).jpg";
import img4 from "./assets/instagram-img (4).jpg";
import img5 from "./assets/instagram-img (5).jpg";
import instagramTitle from "./assets/instagram-section-title.svg";

export default function InstagramSlider() {
  const images = [img1, img2, img3, img4, img5];
  const [activeIndex, setActiveIndex] = useState(2);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % images.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [images.length]);

  const getSlideClass = (index) => {
    if (index === activeIndex) return "slide active";
    if (index === (activeIndex - 1 + images.length) % images.length) return "slide prev";
    if (index === (activeIndex + 1) % images.length) return "slide next";
    if (index === (activeIndex - 2 + images.length) % images.length) return "slide prev-2";
    if (index === (activeIndex + 2) % images.length) return "slide next-2";
    return "slide";
  };

  return (
    <section className="section instagram-section">

      <div className="container-fluid">
        <div className="instagram-header">
          <div className="insta-feed-title">
            <img src={instagramTitle} alt="Insta feed" />
          </div>
        </div>
        <div className="instagram-wrapper">


          <div className="instagram-slider-area">
            <div className="custom-slider">
              {images.map((src, index) => (
                <div key={index} className={getSlideClass(index)}>
                  <a href="#" className="instagram-item">
                    <img src={src} alt={`instagram-img-${index}`} />
                  </a>
                </div>
              ))}
            </div>

            <div className="custom-pagination">
              <span className="current">0{activeIndex + 1}</span>
              <span className="total">0{images.length}</span>
              <span className="arrow" onClick={() => setActiveIndex((prev) => (prev + 1) % images.length)}>&gt;</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
