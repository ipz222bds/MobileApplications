import { View, Text, FlatList, Image, StyleSheet, Dimensions } from 'react-native';

const { width } = Dimensions.get('window');
const imageSize = width / 2 - 20;

const images = [
  { id: '1', url: 'https://picsum.photos/id/1015/400/300', title: 'Гори' },
  { id: '2', url: 'https://picsum.photos/id/104/400/300', title: 'Озеро' },
  { id: '3', url: 'https://picsum.photos/id/106/400/300', title: 'Квіти' },
  { id: '4', url: 'https://picsum.photos/id/15/400/300', title: 'Ліс' },
  { id: '5', url: 'https://picsum.photos/id/169/400/300', title: 'Захід сонця' },
  { id: '6', url: 'https://picsum.photos/id/155/400/300', title: 'Місто' },
];

const GalleryItem = ({ item }) => (
  <View style={styles.card}>
    <Image source={{ uri: item.url }} style={styles.image} />
    <Text style={styles.title}>{item.title}</Text>
  </View>
);

export default function GalleryScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.header}>Фотогалерея</Text>
      <FlatList
        data={images}
        renderItem={({ item }) => <GalleryItem item={item} />}
        keyExtractor={item => item.id}
        numColumns={2}
        contentContainerStyle={styles.list}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f0f0f0',
  },
  header: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginVertical: 16,
    color: '#2e7d64',
  },
  list: {
    paddingHorizontal: 10,
    paddingBottom: 20,
  },
  card: {
    flex: 1,
    margin: 8,
    backgroundColor: '#fff',
    borderRadius: 12,
    overflow: 'hidden',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  image: {
    width: imageSize,
    height: imageSize,
    resizeMode: 'cover',
  },
  title: {
    paddingVertical: 10,
    fontWeight: '500',
    color: '#333',
  },
});