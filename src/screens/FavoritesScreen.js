import React from 'react';
import {View, FlatList, StyleSheet, Text, Image} from 'react-native';
import {useDispatch, useSelector} from 'react-redux';
import {toggleFavorite, selectFavorites} from '../redux/moviesSlice';
import MovieCard from '../components/MovieCard';

const FavoritesScreen = ({navigation}) => {
  const dispatch = useDispatch();
  const favorites = useSelector(selectFavorites);

  const handleMoviePress = (movie) => {
    navigation.navigate('MovieDetail', {movie});
  };

  const handleToggleFavorite = (movie) => {
    dispatch(toggleFavorite(movie));
  };

  const isMovieFavorited = (_movieId) => {
    return true;
  };

  const renderEmpty = () => (
    <View style={styles.emptyContainer}>
      <Image
        source={require('../../assets/icons/heart-outline.png')}
        style={styles.emptyIcon}
      />
      <Text style={styles.emptyText}>No favorites yet</Text>
      <Text style={styles.emptyHint}>
        Browse movies and tap the heart icon to add favorites
      </Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <View style={styles.banner}>
        <Image
          source={require('../../assets/icons/video-player.png')}
          style={styles.bannerIcon}
        />
        <Text style={styles.bannerText}>
          Your favorites are saved locally and will persist after app restart
        </Text>
      </View>

      <FlatList
        data={favorites}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({item}) => (
          <MovieCard
            movie={item}
            isFavorite={isMovieFavorited(item.id)}
            onPress={() => handleMoviePress(item)}
            onToggleFavorite={() => handleToggleFavorite(item)}
          />
        )}
        ListEmptyComponent={renderEmpty}
        contentContainerStyle={favorites.length === 0 && styles.emptyList}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  banner: {
    backgroundColor: '#1c1c1c',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#333',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  bannerIcon: {
    width: 16,
    height: 16,
    marginRight: 8,
    resizeMode: 'contain',
    color:"blue"
  },
  bannerText: {
    color: '#ccc',
    fontSize: 13,
    textAlign: 'center',
    lineHeight: 18,
  },
  emptyList: {
    flexGrow: 1,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 40,
  },
  emptyIcon: {
    width: 80,
    height: 80,
    marginBottom: 16,
    resizeMode: 'contain',
    opacity: 0.5,
  },
  emptyText: {
    color: '#fff',
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  emptyHint: {
    color: '#999',
    fontSize: 15,
    textAlign: 'center',
    lineHeight: 22,
  },
});

export default FavoritesScreen;
