import React, { useState, useEffect } from 'react';
import '../HomeSlider.css';

const manualMovies = [
  {
    id: 1,
    name: "Pride And Prejudice",
    year: "2005",
    genre: "Drama, Romance",
    plot: "Sparks fly when spirited Elizabeth Bennet meets single, rich, and proud Mr. Darcy. But Mr. Darcy reluctantly finds himself falling in love with a woman beneath his class.",
    image: "https://m.media-amazon.com/images/M/MV5BMTA1NDQ3NTcyOTNeQTJeQWpwZ15BbWU3MDA0MzA4MzE@._V1_SX300.jpg",
    imdbID: "tt0414387",
    rating: "7.8"
  },
  {
    id: 2,
    name: "You've Got Mail",
    year: "1998",
    genre: "Comedy, Drama, Romance",
    plot: "Two business rivals who despise each other in real life unwittingly fall in love online over the Internet.",
    image: "https://m.media-amazon.com/images/M/MV5BZTcxNzgzZjMtYzZiZC00MmE1LTg3MzQtZDAxMTYyZWE4MDNhL2ltYWdlXkEyXkFqcGdeQXVyMTQxNzMzNDI@._V1_SX300.jpg",
    imdbID: "tt0128853",
    rating: "6.6"
  },
  {
    id: 3, 
    name: "Anne with An E",
    year: "2017",
    genre: "Drama, Family",
    plot: "The adventures of a young orphan girl living in the late 19th century who, after an abusive childhood, is sent to live with an elderly woman and her aging brother.",
    image: "https://m.media-amazon.com/images/M/MV5BNThmMzJlNzgtYmY5ZC00MDllLThmZTMtNTRiMjQwNmY0NmRhXkEyXkFqcGdeQXVyMTkxNjUyNQ@@._V1_SX300.jpg",
    imdbID: "tt5421602",
    rating: "8.7"
  },
  {
    id: 4,
    name: "Beauty And The Beast",
    year: "1991", 
    genre: "Animation, Family, Fantasy",
    plot: "A prince cursed to spend his days as a hideous monster sets out to regain his humanity by earning a young woman's love.",
    image: "https://m.media-amazon.com/images/M/MV5BMzE5MDM1NDktY2I0OC00YWI5LTk2NzUtYjczNDczOWQxYjM0XkEyXkFqcGdeQXVyMTQxNzMzNDI@._V1_SX300.jpg",
    imdbID: "tt0101414",
    rating: "8.0"
  },
  {
    id: 5,
    name: "The Devil Wears Prada",
    year: "2006",
    genre: "Comedy, Drama",
    plot: "A smart but sensible new graduate lands a job as an assistant to Miranda Priestly, the demanding editor-in-chief of a high fashion magazine.",
    image: "https://m.media-amazon.com/images/M/MV5BZjQ3ZTIzOTItMGNjNC00MWRmLWJlMGEtMjJmMDM5ZDIzZGM3XkEyXkFqcGdeQXVyMTkzODUwNzk@._V1_SX300.jpg",
    imdbID: "tt0458352",
    rating: "6.9"
  }
];

const HomeSlider = ({ onMovieSelect }) => {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prevSlide) => (prevSlide + 1) % manualMovies.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const goToSlide = (index) => {
    setCurrentSlide(index);
  };

  const goToNext = () => {
    setCurrentSlide((prevSlide) => (prevSlide + 1) % manualMovies.length);
  };

  const goToPrev = () => {
    setCurrentSlide((prevSlide) => (prevSlide - 1 + manualMovies.length) % manualMovies.length);
  };

  const currentMovie = manualMovies[currentSlide];

  return (
    <div className="home-slider">
      <h2 className="slider-title">Featured Movies</h2>
      
      <div className="slider-container">
        <button className="slider-arrow slider-arrow-left" onClick={goToPrev}>
          &#8249;
        </button>
        
        <div className="slider-content">
          <div className="movie-poster-container">
            <img 
              src={currentMovie.image} 
              alt={currentMovie.name}
              className="movie-poster-large"
            />
            <div className="movie-rating">
              ⭐ {currentMovie.rating}/10
            </div>
          </div>
          
          <div className="movie-details-container">
            <h3 className="movie-name">{currentMovie.name}</h3>
            <p className="movie-year">{currentMovie.year} • {currentMovie.genre}</p>
            <p className="movie-plot">{currentMovie.plot}</p>
            
            <div className="movie-actions">
              <button 
                className="watch-now-btn"
                onClick={() => onMovieSelect(currentMovie.imdbID)}
              >
                View Details
              </button>
            </div>
          </div>
        </div>
        
        <button className="slider-arrow slider-arrow-right" onClick={goToNext}>
          &#8250;
        </button>
      </div>
      
      <div className="slider-indicators">
        {manualMovies.map((_, index) => (
          <button
            key={index}
            className={`indicator ${index === currentSlide ? 'active' : ''}`}
            onClick={() => goToSlide(index)}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
};

export default HomeSlider;