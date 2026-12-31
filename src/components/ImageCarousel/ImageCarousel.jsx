import { useEffect, useState } from "react";
import "./ImageCarousel.css";
import { ChevronLeft } from "lucide-react";
import { ChevronRight } from "lucide-react";
import carousel1 from "../../assets/images/carousel/carousel1.webp";
import carousel2 from "../../assets/images/carousel/carousel2.webp";
import carousel3 from "../../assets/images/carousel/carousel3.webp";
import carousel4 from "../../assets/images/carousel/carousel4.webp";
import carousel5 from "../../assets/images/carousel/carousel5.webp";
import carousel6 from "../../assets/images/carousel/carousel6.webp";

const images = [
  { id: 1, url: carousel1 },
  { id: 2, url: carousel2 },
  { id: 3, url: carousel3 },
  { id: 4, url: carousel4 },
  { id: 5, url: carousel5 },
  { id: 6, url: carousel6 },
];

function ImageCarousel() {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const handlePreviousClick = () => {
    setCurrentImageIndex(
      currentImageIndex === 0 ? images.length - 1 : currentImageIndex - 1,
    );
  };

  const handleNextClick = () => {
    setCurrentImageIndex((currentImageIndex + 1) % images.length);
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      setCurrentImageIndex((prev) => (prev + 1) % images.length);
    }, 5000);

    return () => clearTimeout(timer);
  }, [currentImageIndex]); //currentImageIndex in the dependency array restarts the timer when the slide changes

  return (
    <section className="carousel">
      <div className="image_container">
        <button className="nav_button left" onClick={handlePreviousClick}>
          <ChevronLeft />
        </button>

        {images.map((image, index) => (
          <img
            src={image.url}
            alt=""
            className={currentImageIndex === index ? "block" : "hidden"}
            key={image.id}
          />
        ))}

        <button className="nav_button right" onClick={handleNextClick}>
          <ChevronRight />
        </button>

        <div className="bars_container">
          {images.map((image, index) => (
            <div
              className={currentImageIndex === index ? "bar active" : "bar"}
              key={index}
              onClick={() => setCurrentImageIndex(index)}
            ></div>
          ))}
        </div>

        <div className="image_text">
          <span>NEW COLLECTION</span>
          <h2>Made to Stand Out</h2>
          <p>Discover trendy outfits designed for every moment of your life</p>
        </div>
      </div>
    </section>
  );
}

export default ImageCarousel;
