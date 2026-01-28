import './MovieCard.css';

/**
 * Component MovieCard
 * Menampilkan informasi film dalam bentuk kartu
 */
const MovieCard = ({ movie }) => {
  // Placeholder image jika poster tidak tersedia
  const posterUrl = movie.Poster !== 'N/A' 
    ? movie.Poster 
    : 'https://via.placeholder.com/300x450?text=No+Poster';

  return (
    <div className="movie-card">
      <div className="movie-poster">
        <img src={posterUrl} alt={movie.Title} />
      </div>
      <div className="movie-info">
        <h3 className="movie-title">{movie.Title}</h3>
        <p className="movie-year">📅 {movie.Year}</p>
        <p className="movie-type">🎬 {movie.Type}</p>
        <a 
          href={`https://www.imdb.com/title/${movie.imdbID}`}
          target="_blank"
          rel="noopener noreferrer"
          className="imdb-link"
        >
          Lihat di IMDb
        </a>
      </div>
    </div>
  );
};

export default MovieCard;