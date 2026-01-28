import MovieCard from './MovieCard';
import './MovieList.css';

/**
 * Component MovieList
 * Menampilkan grid/list dari film-film
 */
const MovieList = ({ movies, loading, error }) => {
  // Tampilkan loading state
  if (loading) {
    return (
      <div className="loading">
        <div className="spinner"></div>
        <p>Mencari film...</p>
      </div>
    );
  }

  // Tampilkan error jika ada
  if (error) {
    return (
      <div className="error">
        <p>❌ {error}</p>
      </div>
    );
  }

  // Tampilkan pesan jika tidak ada hasil
  if (!movies || movies.length === 0) {
    return (
      <div className="no-results">
        <p>🎬 Cari film favorit Anda!</p>
      </div>
    );
  }

  // Tampilkan list film
  return (
    <div className="movie-list">
      <p className="results-count">
        Ditemukan {movies.length} film
      </p>
      <div className="movie-grid">
        {movies.map((movie) => (
          <MovieCard key={movie.imdbID} movie={movie} />
        ))}
      </div>
    </div>
  );
};

export default MovieList;