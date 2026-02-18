import React from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
} from 'react-native';
import {getImageUrl} from '../api/tmdb';

const {width} = Dimensions.get('window');
const CARD_WIDTH = width - 32;

const MovieCard = ({movie, isFavorite, onPress, onToggleFavorite}) => {
  const imageUrl = getImageUrl(movie.poster_path);

  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.8}>
      <View style={styles.cardContent}>
        {imageUrl ? (
          <Image source={{uri: imageUrl}} style={styles.poster} />
        ) : (
          <View style={[styles.poster, styles.placeholderPoster]}>
            <Text style={styles.placeholderText}>No Image</Text>
          </View>
        )}

        <View style={styles.infoContainer}>
          <Text style={styles.title} numberOfLines={2}>
            {movie.title}
          </Text>

          <Text style={styles.releaseDate}>
            {movie.release_date
              ? new Date(movie.release_date).getFullYear()
              : 'Unknown'}
          </Text>

          <Text style={styles.overview} numberOfLines={3}>
            {movie.overview || 'No description available.'}
          </Text>

          <View style={styles.footer}>
            <Image
              source={require('../../assets/icons/star.png')}
              style={styles.starIcon}
            />
            <Text style={styles.rating}>{movie.vote_average.toFixed(1)}</Text>
          </View>
        </View>

        <TouchableOpacity
          style={styles.favoriteButton}
          onPress={onToggleFavorite}
          activeOpacity={0.7}>
          <Image
            source={isFavorite ? require('../../assets/icons/heart-filled.png') : require('../../assets/icons/heart-outline.png')}
            style={styles.heartIcon}
          />
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    width: CARD_WIDTH,
    backgroundColor: '#1c1c1c',
    borderRadius: 8,
    marginHorizontal: 16,
    marginVertical: 8,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#333',
  },
  cardContent: {
    flexDirection: 'row',
    padding: 12,
  },
  poster: {
    width: 80,
    height: 120,
    borderRadius: 4,
    backgroundColor: '#333',
  },
  placeholderPoster: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  placeholderText: {
    color: '#666',
    fontSize: 12,
  },
  infoContainer: {
    flex: 1,
    marginLeft: 12,
    justifyContent: 'space-between',
  },
  title: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  releaseDate: {
    color: '#999',
    fontSize: 12,
    marginBottom: 6,
  },
  overview: {
    color: '#ccc',
    fontSize: 13,
    lineHeight: 18,
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
  },
  starIcon: {
    width: 16,
    height: 16,
    marginRight: 4,
    resizeMode: 'contain',
  },
  rating: {
    color: '#ffd700',
    fontSize: 14,
    fontWeight: '600',
  },
  favoriteButton: {
    position: 'absolute',
    top: 8,
    right: 8,
    padding: 4,
  },
  heartIcon: {
    width: 24,
    height: 24,
    resizeMode: 'contain',
  },
});

export default MovieCard;
