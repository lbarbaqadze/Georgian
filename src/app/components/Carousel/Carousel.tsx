'use client'
import { useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import { useEffect } from 'react';

const path = process.env.NODE_ENV === 'production' ? '/Georgian' : '';

const images = [
  { 
    src: `${path}/home-images/bg2.png`, 
    title: 'Tbilisi', 
    text: 'Discover the Vibrant Heart of Tbilisi City!' 
  },
  { 
    src: `${path}/home-images/baxmaro.webp`, 
    title: 'Bakhmaro', 
    text: 'Breathe Fresh Mountain Air in Bakhmaro!' 
  },
  { 
    src: `${path}/home-images/bg4.jpg`, 
    title: 'Kazbegi', 
    text: 'Stand Among the Majestic Peaks of Kazbegi!' 
  },
  { 
    src: `${path}/home-images/bg3.jpg`, 
    title: 'Signaghi', 
    text: 'Fall in Love with Romantic Signaghi Town!' 
  },
  { 
    src: `${path}/home-images/bg5.jpg`, 
    title: 'Achara', 
    text: 'Sun, Sea, and Lush Green in Achara!' 
  },
];



export default function Carousel() {
    const [activeIndex, setActiveIndex] = useState(0);

    useEffect(() => {
        import('bootstrap/dist/js/bootstrap.bundle.min.js');
    }, []);

    return (
        <div id="myCarousel" className="carousel slide mb-6" data-bs-ride="carousel"
            style={{ padding: "20px" }}>

            <div className="carousel-indicators" style={{ borderRadius: "20px" }}>
                {images.map((_, idx) => (
                    <button
                        key={idx}
                        type="button"
                        data-bs-target="#myCarousel"
                        data-bs-slide-to={idx}
                        className={idx === activeIndex ? 'active' : ''}
                        aria-current={idx === activeIndex ? 'true' : undefined}
                        aria-label={`Slide ${idx + 1}`}
                        onClick={() => setActiveIndex(idx)}
                    />
                ))}
            </div>


            <div className="carousel-inner">
                {images.map((img, idx) => (
                    <div key={idx} className={`carousel-item ${idx === activeIndex ? 'active' : ''}`}>
                        <img
                            src={img.src}
                            className="d-block w-100 carousel-image"
                            alt={img.title}
                            style={{ borderRadius: "20px" }}
                        />
                        <div className="container">
                            <div className={`carousel-caption ${idx % 3 === 0 ? 'text-start' : idx % 3 === 1 ? '' : 'text-end'}`}>
                                <h1>{img.title}</h1>
                                <p                                
                                >{img.text}</p>
                            </div>
                        </div>
                    </div>
                ))}
            </div>


            <button className="carousel-control-prev" type="button" data-bs-target="#myCarousel" data-bs-slide="prev">
                <span className="carousel-control-prev-icon" aria-hidden="true"></span>
                <span className="visually-hidden">Previous</span>
            </button>
            <button className="carousel-control-next" type="button" data-bs-target="#myCarousel" data-bs-slide="next">
                <span className="carousel-control-next-icon" aria-hidden="true"></span>
                <span className="visually-hidden">Next</span>
            </button>

            <style jsx>{`
        .carousel-image {
          width: 100%;
          max-height: 700px; 
          object-fit: cover;  
        }
      `}</style>
        </div>
    );
}
