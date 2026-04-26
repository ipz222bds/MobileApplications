import { View, Text, Image, StyleSheet, ScrollView } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { products } from '../../../data/products';

export default function DetailsScreen() {
  const { id } = useLocalSearchParams();
  const product = products.find((p) => p.id === id);

  if (!product) {
    return (
      <View style={styles.centered}>
        <Text style={styles.errorText}>Товар не знайдено!</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <Image source={{ uri: product.image }} style={styles.image} />
      <View style={styles.infoContainer}>
        <Text style={styles.name}>{product.name}</Text>
        <Text style={styles.price}>{product.price} ₴</Text>
        <Text style={styles.descriptionHeader}>Опис:</Text>
        <Text style={styles.description}>{product.description}</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  centered: { 
    flex: 1, 
    justifyContent: 'center', 
    alignItems: 'center' 
  },
  errorText: { 
    fontSize: 18, 
    color: 'red' 
  },
  container: { 
    flex: 1, 
    backgroundColor: '#fff' 
  },
  image: { 
    width: '100%', 
    height: 300, 
    resizeMode: 'contain', 
    backgroundColor: '#f9f9f9' 
  },
  infoContainer: { 
    padding: 20 
  },
  name: { 
    fontSize: 24, 
    fontWeight: 'bold', 
    marginBottom: 10 
  },
  price: { 
    fontSize: 22, 
    color: 'green', 
    fontWeight: 'bold',
    marginBottom: 20 
  },
  descriptionHeader: { 
    fontSize: 18, 
    fontWeight: '600', 
    marginBottom: 5 
  },
  description: { 
    fontSize: 16, 
    lineHeight: 24, 
    color: '#444' 
  }
});