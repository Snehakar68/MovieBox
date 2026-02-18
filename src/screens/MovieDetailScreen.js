import React from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import {useDispatch, useSelector} from 'react-redux';
import {toggleFavorite, selectFavorites} from '../redux/moviesSlice';
import {getImageUrl} from '../api/tmdb';

const {width} = Dimensions.get('window');

const MovieDetailScreen = ({route}) => {
  const {movie} = route.params;
  const dispatch = useDispatch();
  const favorites = useSelector(selectFavorites);

  const isFavorite = favorites.some((fav) => fav.id === movie.id);

  const posterUrl = getImageUrl(movie.poster_path);
  const backdropUrl = getImageUrl(movie.backdrop_path);

  const handleToggleFavorite = () => {
    dispatch(toggleFavorite(movie));
  };

  return (
    <ScrollView style={styles.container}>
      {backdropUrl ? (
        <Image
          source={{uri: backdropUrl}}
          style={styles.backdrop}
          resizeMode="cover"
        />
      ) : (
        <View style={[styles.backdrop, styles.placeholderBackdrop]}>
          <Text style={styles.placeholderText}>No Backdrop</Text>
        </View>
      )}

      {/* Content */}
      <View style={styles.content}>
        <View style={styles.topRow}>
          {/* Poster */}
          {posterUrl ? (
            <Image source={{uri: posterUrl}} style={styles.poster} />
          ) : (
            <View style={[styles.poster, styles.placeholderPoster]}>
              <Text style={styles.placeholderText}>No Poster</Text>
            </View>
          )}

          {/* Title and Info */}
          <View style={styles.infoColumn}>
            <Text style={styles.title}>{movie.title}</Text>

            <View style={styles.dateRow}>
              <Image
                source={require('../../assets/icons/calendar.png')}
                style={styles.iconSmall}
              />
              <Text style={styles.releaseDate}>
                {movie.release_date
                  ? new Date(movie.release_date).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric',
                    })
                  : 'Unknown'}
              </Text>
            </View>

            <View style={styles.ratingRow}>
              <Image
                source={require('../../assets/icons/star.png')}
                style={styles.iconSmall}
              />
              <Text style={styles.rating}>{movie.vote_average.toFixed(1)}</Text>
              <Text style={styles.voteCount}>({movie.vote_count} votes)</Text>
            </View>

            <View style={styles.popularityRow}>
              <Image
                source={require('../../assets/icons/fire.png')}
                style={styles.iconSmall}
              />
              <Text style={styles.popularity}>
                Popularity: {movie.popularity.toFixed(0)}
              </Text>
            </View>
          </View>
        </View>

        {/* Favorite Button */}
        <TouchableOpacity
          style={[
            styles.favoriteButton,
            isFavorite && styles.favoriteButtonActive,
          ]}
          onPress={handleToggleFavorite}
          activeOpacity={0.8}>
          <View style={styles.favoriteButtonContent}>
            <Image
              source={isFavorite ? require('../../assets/icons/heart-filled.png') : require('../../assets/icons/heart-outline.png')}
              style={styles.favoriteIcon}
            />
            <Text style={styles.favoriteButtonText}>
              {isFavorite ? 'Remove from Favorites' : 'Add to Favorites'}
            </Text>
          </View>
        </TouchableOpacity>

        {/* Overview */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Overview</Text>
          <Text style={styles.overview}>
            {movie.overview || 'No description available.'}
          </Text>
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  backdrop: {
    width: width,
    height: 220,
    backgroundColor: '#1c1c1c',
  },
  placeholderBackdrop: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  placeholderText: {
    color: '#666',
    fontSize: 14,
  },
  content: {
    padding: 16,
  },
  topRow: {
    flexDirection: 'row',
    marginBottom: 20,
  },
  poster: {
    width: 120,
    height: 180,
    borderRadius: 8,
    backgroundColor: '#1c1c1c',
  },
  placeholderPoster: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  infoColumn: {
    flex: 1,
    marginLeft: 16,
    justifyContent: 'flex-start',
  },
  title: {
    color: '#fff',
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  dateRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  releaseDate: {
    color: '#999',
    fontSize: 14,
    marginLeft: 6,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },
  iconSmall: {
    width: 16,
    height: 16,
    marginRight: 6,
    resizeMode: 'contain',
  },
  rating: {
    color: '#ffd700',
    fontSize: 16,
    fontWeight: '600',
    marginRight: 8,
  },
  voteCount: {
    color: '#999',
    fontSize: 13,
  },
  popularityRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  popularity: {
    color: '#ff6b6b',
    fontSize: 14,
    fontWeight: '500',
  },
  favoriteButton: {
    backgroundColor: '#333',
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 20,
    borderWidth: 2,
    borderColor: '#555',
  },
  favoriteButtonActive: {
    backgroundColor: '#e50914',
    borderColor: '#e50914',
  },
  favoriteButtonContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  favoriteIcon: {
    width: 20,
    height: 20,
    marginRight: 8,
    resizeMode: 'contain',
  },
  favoriteButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  section: {
    marginBottom: 20,
  },
  sectionTitle: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  overview: {
    color: '#ccc',
    fontSize: 15,
    lineHeight: 22,
  },
});

export default MovieDetailScreen;
