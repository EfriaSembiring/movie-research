import axios from 'axios';

// Ganti dengan API key Anda sendiri dari omdbapi.com
const API_KEY = '1548074a'; 
const BASE_URL = 'https://www.omdbapi.com/';

/**
 * Fungsi untuk mencari film berdasarkan judul
 * @param {string} searchTerm - Kata kunci pencarian
 * @returns {Promise} - Data film dari API
 */
export const searchMovies = async (searchTerm) => {
  try {
    const response = await axios.get(BASE_URL, {
      params: {
        apikey: API_KEY,
        s: searchTerm, // 's' untuk search
        type: 'movie'  // filter hanya film
      }
    });
    
    if (response.data.Response === 'True') {
      return response.data.Search;
    } else {
      throw new Error(response.data.Error);
    }
  } catch (error) {
    console.error('Error fetching movies:', error);
    throw error;
  }
};

/**
 * Fungsi untuk mendapatkan detail film berdasarkan IMDb ID
 * @param {string} imdbID - ID film dari IMDb
 * @returns {Promise} - Detail lengkap film
 */
export const getMovieDetails = async (imdbID) => {
  try {
    const response = await axios.get(BASE_URL, {
      params: {
        apikey: API_KEY,
        i: imdbID, // 'i' untuk IMDb ID
        plot: 'full' // untuk mendapatkan plot lengkap
      }
    });
    
    if (response.data.Response === 'True') {
      return response.data;
    } else {
      throw new Error(response.data.Error);
    }
  } catch (error) {
    console.error('Error fetching movie details:', error);
    throw error;
  }
};