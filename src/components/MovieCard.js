import React from 'react';

const MovieCard = ({ movie, onSelect }) => {
  const handleClick = () => {
    onSelect(movie.imdbID);
  };

  return (
    <div className="movie-card" onClick={handleClick}>
      <div className="movie-poster">
        {movie.Poster !== 'N/A' ? (
          <img src={movie.Poster} alt={`Poster for ${movie.Title}`} />
        ) : (
          <div className="no-poster">No Poster Available</div>
        )}
      </div>
      
      <div className="movie-info">
        <h3 className="movie-title">{movie.Title}</h3>
        <p className="movie-year">{movie.Year}</p>
        <p className="movie-type">{movie.Type}</p>
      </div>
    </div>
  );
};

export default MovieCard;