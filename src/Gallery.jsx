
import { useState } from 'react';
import './Gallery.css';

function Gallery() {
  const images = [
    '/images/gameplay1.png',
    '/images/gameplay2.png',
    '/images/gameplay3.png',
    '/images/gameplay4.png'
  ];

  const [selectedImage, setSelectedImage] = useState(null);

  const nextImage = () => {
    setSelectedImage((selectedImage + 1) % images.length);
  };

  const prevImage = () => {
    setSelectedImage(
      (selectedImage - 1 + images.length) % images.length
    );
  };

  return (
    <section className="gallery-section">
      <h1>Explore the Gameplay</h1>
      <p>Take a look at the magical world of Sprouts and Lands!</p>

      <div className="gallery-grid">
        {images.map((image, index) => (
          <div
            className="gallery-item"
            key={index}
            onClick={() => setSelectedImage(index)}
          >
            <img
              src={image}
              alt={`Gameplay screenshot ${index + 1}`}
            />
          </div>
        ))}
      </div>

      {selectedImage !== null && (
        <div
          className="lightbox"
          onClick={() => setSelectedImage(null)}
        >
          <button
            className="close-btn"
            onClick={() => setSelectedImage(null)}
          >
            &times;
          </button>

          <button
            className="prev-btn"
            onClick={(e) => {
              e.stopPropagation();
              prevImage();
            }}
          >
            &#10094;
          </button>

          <img
            src={images[selectedImage]}
            alt="Selected gameplay"
            onClick={(e) => e.stopPropagation()}
          />

          <button
            className="next-btn"
            onClick={(e) => {
              e.stopPropagation();
              nextImage();
            }}
          >
            &#10095;
          </button>
        </div>
      )}
    </section>
  );
}

export default Gallery;
