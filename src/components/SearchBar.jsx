import { useState } from 'react';
import './SearchBar.css';

/**
 * Component SearchBar
 * Menangani input pencarian dari user
 */
const SearchBar = ({ onSearch }) => {
  const [searchTerm, setSearchTerm] = useState('');

  // Handler untuk form submit
  const handleSubmit = (e) => {
    e.preventDefault(); // Mencegah page reload
    
    if (searchTerm.trim()) {
      onSearch(searchTerm); // Kirim search term ke parent component
    }
  };

  return (
    <div className="search-bar">
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Cari film... (contoh: Avengers)"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="search-input"
        />
        <button type="submit" className="search-button">
          🔍 Cari
        </button>
      </form>
    </div>
  );
};

export default SearchBar;