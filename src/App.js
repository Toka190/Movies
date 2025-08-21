import React, { useState, useEffect, useCallback } from 'react';
import axios from 'axios';
import MovieList from './components/MovieList';
import SearchBar from './components/SearchBar';
import Filter from './components/Filter';
import LoadingSpinner from './components/LoadingSpinner';
import ErrorMessage from './components/ErrorMessage';
import MovieDetails from './components/MovieDetails';
import HomeSlider from './components/HomeSlider'; 
import './App.css';

function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

function App() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [typeFilter, setTypeFilter] = useState('all');
  const [yearFilter, setYearFilter] = useState('all');
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [showDetails, setShowDetails] = useState(false);

  const fetchMovies = useCallback(async (query, type = 'all', year = 'all') => {
    if (!query.trim()) {
      setMovies([]);
      return;
    }

    setLoading(true);
    setError(null);
    
    try {
      let url = `https://www.omdbapi.com/?apikey=718a2b1e&s=${encodeURIComponent(query)}`;
      
      if (type !== 'all') {
        url += `&type=${type}`;
      }
      
      if (year !== 'all') {
        url += `&y=${year}`;
      }
      
      const response = await axios.get(url);
      
      if (response.data.Response === 'True') {
        setMovies(response.data.Search || []);
      } else {
        setMovies([]);
        if (response.data.Error) {
          setError(response.data.Error);
        }
      }
    } catch (err) {
      setError('Failed to fetch movies. Please try again later.');
      console.error('Error fetching movies:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchMovieDetails = async (imdbID) => {
    try {
      setLoading(true);
      const response = await axios.get(
        `https://www.omdbapi.com/?apikey=718a2b1e&i=${imdbID}&plot=full`
      );
      
      if (response.data.Response === 'True') {
        setSelectedMovie(response.data);
        setShowDetails(true);
      } else {
        if (response.data.Error) {
          setError(response.data.Error);
        }
      }
    } catch (err) {
      setError('Failed to fetch movie details.');
      console.error('Error fetching movie details:', err);
    } finally {
      setLoading(false);
    }
  };

  const debouncedFetchMovies = useCallback(
    debounce((query, type, year) => {
      fetchMovies(query, type, year);
    }, 500),
    [fetchMovies]
  );

  useEffect(() => {
    debouncedFetchMovies(searchQuery, typeFilter, yearFilter);
  }, [searchQuery, typeFilter, yearFilter, debouncedFetchMovies]);

  const closeMovieDetails = () => {
    setShowDetails(false);
    setSelectedMovie(null);
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>🎬 MovieScope</h1>
        <p>Discover movies, posters, and ratings — all in one place. </p>
      </header>
      
      <div className="main-content">
        <div className="search-container">
          <SearchBar 
            value={searchQuery}
            onChange={setSearchQuery}
            placeholder="Search for movies..."
          />
          
          <div className="filters">
            <Filter 
              value={typeFilter}
              onChange={setTypeFilter}
              options={[
                { value: 'all', label: 'All Types' },
                { value: 'movie', label: 'Movies' },
                { value: 'series', label: 'Series' },
                { value: 'episode', label: 'Episodes' }
              ]}
            />
            
            <Filter 
              value={yearFilter}
              onChange={setYearFilter}
              options={[
                { value: 'all', label: 'All Years' },
                { value: '2020', label: '2020s' },
                { value: '2010', label: '2010s' },
                { value: '2000', label: '2000s' },
                { value: '1990', label: '1990s' },
                { value: '1980', label: '1980s' },
                { value: '1970', label: '1970s' }
              ]}
            />
          </div>
        </div>
        
      {!searchQuery && (
          <HomeSlider onMovieSelect={fetchMovieDetails} />
        )}
        
        {loading && <LoadingSpinner />}
        
        {error && <ErrorMessage message={error} onRetry={() => fetchMovies(searchQuery, typeFilter, yearFilter)} />}
        
        {!loading && !error && movies.length === 0 && searchQuery && (
          <div className="no-results">
            <p>No movies found. Try a different search term.</p>
          </div>
        )}
        
        {!loading && !error && movies.length > 0 && (
          <MovieList 
            movies={movies} 
            onMovieSelect={fetchMovieDetails}
          />
        )}
        
        
        {showDetails && selectedMovie && (
          <MovieDetails 
            movie={selectedMovie} 
            onClose={closeMovieDetails}
          />
        )}
      </div>
      
      <footer className="app-footer">
        <p>&copy; {new Date().getFullYear()} All rights reserved. Made with ❤️ by Toka Salah</p>
      </footer>
    </div>
  );
}

export default App;