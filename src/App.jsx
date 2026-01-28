import { useState } from 'react';
import SearchBar from './components/SearchBar';
import MovieList from './components/MovieList';
import { searchMovies } from './services/api';
import './App.css';

/**
 * Component App (Main Component)
 * Mengelola state dan orchestrate semua component
 */
function App() {
  // State Management
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  /**
   * Handler untuk pencarian film
   * Dipanggil ketika user submit form search
   */
  const handleSearch = async (searchTerm) => {
    setLoading(true);  // Mulai loading
    setError(null);     // Reset error
    setMovies([]);      // Clear movies sebelumnya

    try {
      // Panggil API
      const results = await searchMovies(searchTerm);
      setMovies(results); // Set hasil ke state
    } catch (err) {
      // Handle error
      setError(err.message || 'Terjadi kesalahan saat mencari film');
    } finally {
      setLoading(false); // Stop loading
    }
  };

  return (
    <div className="app">
      {/* Header */}
      <header className="app-header">
        <h1>🎬 Movie Search App</h1>
        <p>Cari film favorit Anda dengan mudah!</p>
      </header>

      {/* Main Content */}
      <main className="app-main">
        {/* Search Bar Component */}
        <SearchBar onSearch={handleSearch} />

        {/* Movie List Component */}
        <MovieList 
          movies={movies} 
          loading={loading} 
          error={error} 
        />
      </main>

      {/* Footer */}
      <footer className="app-footer">
        <p>
          Data dari{' '}
          <a 
            href="https://www.omdbapi.com/" 
            target="_blank" 
            rel="noopener noreferrer"
          >
            OMDb API
          </a>
        </p>
      </footer>
    </div>
  );
}

export default App;