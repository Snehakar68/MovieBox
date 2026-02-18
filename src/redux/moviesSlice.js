import {createSlice} from '@reduxjs/toolkit';

const initialState = {
  popularMovies: [],
  popularPage: 0,
  popularTotalPages: 1,
  popularLoading: false,
  popularError: null,

  searchResults: [],
  searchQuery: '',
  searchPage: 0,
  searchTotalPages: 1,
  searchLoading: false,
  searchError: null,

  favorites: [],
};

const moviesSlice = createSlice({
  name: 'movies',
  initialState,
  reducers: {
    fetchPopularMoviesStart: (state) => {
      state.popularLoading = true;
      state.popularError = null;
    },

    fetchPopularMoviesSuccess: (state, action) => {
      state.popularLoading = false;
      const existingIds = state.popularMovies.map((m) => m.id);
      const newMovies = action.payload.movies.filter(
        (movie) => !existingIds.includes(movie.id)
      );
      state.popularMovies = [...state.popularMovies, ...newMovies];
      state.popularPage = action.payload.page;
      state.popularTotalPages = action.payload.totalPages;
    },

    fetchPopularMoviesFailure: (state, action) => {
      state.popularLoading = false;
      state.popularError = action.payload;
    },

    setSearchQuery: (state, action) => {
      state.searchQuery = action.payload;
      if (action.payload === '') {
        state.searchResults = [];
        state.searchPage = 0;
      }
    },

    fetchSearchResultsStart: (state) => {
      state.searchLoading = true;
      state.searchError = null;
    },

    fetchSearchResultsSuccess: (state, action) => {
      state.searchLoading = false;
      if (action.payload.page === 1) {
        state.searchResults = action.payload.movies;
      } else {
        const existingIds = state.searchResults.map((m) => m.id);
        const newMovies = action.payload.movies.filter(
          (movie) => !existingIds.includes(movie.id)
        );
        state.searchResults = [...state.searchResults, ...newMovies];
      }
      state.searchPage = action.payload.page;
      state.searchTotalPages = action.payload.totalPages;
    },

    fetchSearchResultsFailure: (state, action) => {
      state.searchLoading = false;
      state.searchError = action.payload;
    },

    clearSearch: (state) => {
      state.searchQuery = '';
      state.searchResults = [];
      state.searchPage = 0;
      state.searchError = null;
    },

    toggleFavorite: (state, action) => {
      const movie = action.payload;
      const existingIndex = state.favorites.findIndex(
        (fav) => fav.id === movie.id,
      );

      if (existingIndex >= 0) {
        state.favorites.splice(existingIndex, 1);
      } else {
        state.favorites.push(movie);
      }
    },
  },
});

export const {
  fetchPopularMoviesStart,
  fetchPopularMoviesSuccess,
  fetchPopularMoviesFailure,
  setSearchQuery,
  fetchSearchResultsStart,
  fetchSearchResultsSuccess,
  fetchSearchResultsFailure,
  clearSearch,
  toggleFavorite,
} = moviesSlice.actions;

export default moviesSlice.reducer;

export const selectPopularMovies = (state) => state.movies.popularMovies;
export const selectPopularLoading = (state) => state.movies.popularLoading;
export const selectPopularError = (state) => state.movies.popularError;
export const selectPopularPage = (state) => state.movies.popularPage;
export const selectPopularTotalPages = (state) => state.movies.popularTotalPages;

export const selectSearchResults = (state) => state.movies.searchResults;
export const selectSearchQuery = (state) => state.movies.searchQuery;
export const selectSearchLoading = (state) => state.movies.searchLoading;
export const selectSearchError = (state) => state.movies.searchError;
export const selectSearchPage = (state) => state.movies.searchPage;
export const selectSearchTotalPages = (state) => state.movies.searchTotalPages;

export const selectFavorites = (state) => state.movies.favorites;

// Helper selector to check if a movie is favorited
export const selectIsMovieFavorited = (movieId) => (state) =>
  state.movies.favorites.some((fav) => fav.id === movieId);
