import React from 'react';

const MovieDetails = ({ movie, onClose }) => {
  return (
    <div className="movie-details-overlay">
      <div className="movie-details">
        <button className="close-btn" onClick={onClose}>×</button>
        
        <div className="details-content">
          <div className="details-poster">
            {movie.Poster !== 'N/A' ? (
              <img src={movie.Poster} alt={`Poster for ${movie.Title}`} />
            ) : (
              <div className="no-poster">No Poster Available</div>
            )}
          </div>
          
          <div className="details-info">
            <h2>{movie.Title}</h2>
            <div className="details-meta">
              <span>{movie.Year}</span>
              <span>•</span>
              <span>{movie.Rated}</span>
              <span>•</span>
              <span>{movie.Runtime}</span>
            </div>
            
            <div className="details-ratings">
              {movie.Ratings && movie.Ratings.map((rating, index) => (
                <div key={index} className="rating">
                  <span className="rating-source">{rating.Source}</span>
                  <span className="rating-value">{rating.Value}</span>
                </div>
              ))}
            </div>
            
            <div className="details-plot">
              <p>{movie.Plot}</p>
            </div>
            
            <div className="details-grid">
              <div className="detail-item">
                <strong>Director:</strong> {movie.Director}
              </div>
              <div className="detail-item">
                <strong>Actors:</strong> {movie.Actors}
              </div>
              <div className="detail-item">
                <strong>Genre:</strong> {movie.Genre}
              </div>
              <div className="detail-item">
                <strong>Language:</strong> {movie.Language}
              </div>
              <div className="detail-item">
                <strong>Country:</strong> {movie.Country}
              </div>
              <div className="detail-item">
                <strong>Awards:</strong> {movie.Awards}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MovieDetails;