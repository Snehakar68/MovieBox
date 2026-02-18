import React, { useEffect, useCallback, useState } from 'react';
import {
  View,
  FlatList,
  TextInput,
  StyleSheet,
  ActivityIndicator,
  TouchableOpacity,
  Text,
  Image,
} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import {
  fetchPopularMoviesStart,
  fetchPopularMoviesSuccess,
  fetchPopularMoviesFailure,
  fetchSearchResultsStart,
  fetchSearchResultsSuccess,
  fetchSearchResultsFailure,
  setSearchQuery,
  clearSearch,
  toggleFavorite,
  selectPopularMovies,
  selectPopularLoading,
  selectPopularError,
  selectPopularPage,
  selectPopularTotalPages,
  selectSearchResults,
  selectSearchQuery,
  selectSearchLoading,
  selectSearchError,
  selectSearchPage,
  selectSearchTotalPages,
  selectFavorites,
} from '../redux/moviesSlice';
import { fetchPopularMovies, searchMovies } from '../api/tmdb';
import MovieCard from '../components/MovieCard';
import LoadingErrorView from '../components/LoadingErrorView';

const HomeScreen = ({ navigation }) => {
  const dispatch = useDispatch();

  const [searchText, setSearchText] = useState('');

  const popularMovies = useSelector(selectPopularMovies);
  const popularLoading = useSelector(selectPopularLoading);
  const popularError = useSelector(selectPopularError);
  const popularPage = useSelector(selectPopularPage);
  const popularTotalPages = useSelector(selectPopularTotalPages);

  const searchResults = useSelector(selectSearchResults);
  const searchQuery = useSelector(selectSearchQuery);
  const searchLoading = useSelector(selectSearchLoading);
  const searchError = useSelector(selectSearchError);
  const searchPage = useSelector(selectSearchPage);
  const searchTotalPages = useSelector(selectSearchTotalPages);

  const favorites = useSelector(selectFavorites);

  const isSearching = searchQuery.length > 0;
  const displayedMovies = isSearching ? searchResults : popularMovies;
  const currentLoading = isSearching ? searchLoading : popularLoading;
  const currentError = isSearching ? searchError : popularError;

  useEffect(() => {
    if (popularMovies.length === 0) {
      loadPopularMovies(1);
    }
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (searchText.trim() !== searchQuery) {
        if (searchText.trim().length > 0) {
          dispatch(setSearchQuery(searchText.trim()));
          performSearch(searchText.trim(), 1);
        } else {
          dispatch(clearSearch());
        }
      }
    }, 500);

    return () => clearTimeout(timer);
  }, [searchText]);

  const loadPopularMovies = async page => {
    dispatch(fetchPopularMoviesStart());
    try {
      const data = await fetchPopularMovies(page);
      dispatch(
        fetchPopularMoviesSuccess({
          movies: data.results,
          page: data.page,
          totalPages: data.total_pages,
        }),
      );
    } catch (error) {
      dispatch(
        fetchPopularMoviesFailure(
          error instanceof Error ? error.message : 'Failed to load movies',
        ),
      );
    }
  };

  const performSearch = async (query, page) => {
    dispatch(fetchSearchResultsStart());
    try {
      const data = await searchMovies(query, page);
      dispatch(
        fetchSearchResultsSuccess({
          movies: data.results,
          page: data.page,
          totalPages: data.total_pages,
        }),
      );
    } catch (error) {
      dispatch(
        fetchSearchResultsFailure(
          error instanceof Error ? error.message : 'Search failed',
        ),
      );
    }
  };

  const handleLoadMore = useCallback(() => {
    if (currentLoading) {
      return;
    }

    if (isSearching) {
      if (searchPage < searchTotalPages) {
        performSearch(searchQuery, searchPage + 1);
      }
    } else {
      if (popularPage < popularTotalPages) {
        loadPopularMovies(popularPage + 1);
      }
    }
  }, [
    currentLoading,
    isSearching,
    searchPage,
    searchTotalPages,
    popularPage,
    popularTotalPages,
  ]);

  const handleMoviePress = movie => {
    navigation.navigate('MovieDetail', { movie });
  };

  const handleToggleFavorite = movie => {
    dispatch(toggleFavorite(movie));
  };

  const isMovieFavorited = movieId => {
    return favorites.some(fav => fav.id === movieId);
  };

  const renderFooter = () => {
    if (!currentLoading) {
      return null;
    }
    return (
      <View style={styles.footerLoader}>
        <ActivityIndicator size="small" color="#e50914" />
        <Text style={styles.footerText}>Loading more...</Text>
      </View>
    );
  };

  const renderEmpty = () => {
    if (currentLoading && displayedMovies.length === 0) {
      return <LoadingErrorView loading={true} error={null} />;
    }
    if (currentError) {
      return <LoadingErrorView loading={false} error={currentError} />;
    }
    if (isSearching && displayedMovies.length === 0) {
      return (
        <LoadingErrorView
          loading={false}
          error={null}
          emptyMessage={`No results found for "${searchQuery}"`}
        />
      );
    }
    return null;
  };

  return (
    <View style={styles.container}>
      <View style={styles.searchContainer}>
        <TextInput
          style={styles.searchInput}
          placeholder="Search movies..."
          placeholderTextColor="#666"
          value={searchText}
          onChangeText={setSearchText}
          autoCapitalize="none"
          autoCorrect={false}
        />
        {searchText.length > 0 && (
          <TouchableOpacity
            onPress={() => {
              setSearchText('');
              dispatch(clearSearch());
            }}
            style={styles.clearButton}
          >
            {/* <Text style={styles.clearButtonText}>✕</Text> */}
            <Image
              source={require('../../assets/icons/close-icon.png')}
              style={{ width: 20, height: 20, tintColor: '#fff' }}
            />
          </TouchableOpacity>
        )}
      </View>

      <View style={styles.headerRow}>
        <Text style={styles.headerTitle}>
          {isSearching ? 'Search Results' : 'Popular Movies'}
        </Text>
        <TouchableOpacity
          style={styles.favoritesButton}
          onPress={() => navigation.navigate('Favorites')}
        >
          <View style={styles.favoritesButtonContent}>
            <Image
              source={require('../../assets/icons/heart-filled.png')}
              style={styles.favoritesIcon}
            />
            <Text style={styles.favoritesButtonText}>
              Favorites ({favorites.length})
            </Text>
          </View>
        </TouchableOpacity>
      </View>

      <FlatList
        data={displayedMovies}
        keyExtractor={item => item.id.toString()}
        renderItem={({ item }) => (
          <MovieCard
            movie={item}
            isFavorite={isMovieFavorited(item.id)}
            onPress={() => handleMoviePress(item)}
            onToggleFavorite={() => handleToggleFavorite(item)}
          />
        )}
        onEndReached={handleLoadMore}
        onEndReachedThreshold={0.5}
        ListFooterComponent={renderFooter}
        ListEmptyComponent={renderEmpty}
        contentContainerStyle={
          displayedMovies.length === 0 && styles.emptyContainer
        }
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#1c1c1c',
    borderBottomWidth: 1,
    borderBottomColor: '#333',
  },
  searchInput: {
    flex: 1,
    height: 40,
    backgroundColor: '#2c2c2c',
    borderRadius: 8,
    paddingHorizontal: 12,
    color: '#fff',
    fontSize: 16,
  },
  clearButton: {
    marginLeft: 8,
    padding: 8,
  },
  clearButtonText: {
    color: '#fff',
    fontSize: 20,
    fontWeight: 'bold',
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#000',
  },
  headerTitle: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  favoritesButton: {
    backgroundColor: '#e50914',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 6,
  },
  favoritesButtonContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  favoritesIcon: {
    width: 16,
    height: 16,
    marginRight: 6,
    resizeMode: 'contain',
  },
  favoritesButtonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
  },
  footerLoader: {
    paddingVertical: 20,
    alignItems: 'center',
  },
  footerText: {
    color: '#999',
    marginTop: 8,
    fontSize: 14,
  },
  emptyContainer: {
    flexGrow: 1,
  },
});

export default HomeScreen;
