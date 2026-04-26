import { View, Text, FlatList, Image, TouchableOpacity, Button, StyleSheet } from 'react-native';
import { Link } from 'expo-router';
import { products } from '../../data/products';
import { useAuth } from '../../context/AuthContext';

export default function CatalogScreen() {
  const { logout } = useAuth();

  const renderItem = ({ item }) => (
    <Link href={`/details/${item.id}`} asChild>
      <TouchableOpacity style={styles.card}>
        <Image source={{ uri: item.image }} style={styles.image} />
        <View style={styles.info}>
          <Text style={styles.name}>{item.name}</Text>
          <Text style={styles.price}>{item.price} ₴</Text>
        </View>
      </TouchableOpacity>
    </Link>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Button title="Вийти" onPress={logout} color="red" />
      </View>
      <FlatList
        data={products}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={{ paddingBottom: 20 }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: '#f5f5f5' 
  },
  header: { 
    padding: 10, 
    alignItems: 'flex-end' 
  },
  card: { 
    flexDirection: 'row', 
    backgroundColor: '#fff', 
    marginHorizontal: 10, 
    marginVertical: 5, 
    padding: 10, 
    borderRadius: 8,
    elevation: 2, 
    shadowColor: '#000', 
    shadowOpacity: 0.1,
    shadowRadius: 4
  },
  image: { 
    width: 80, 
    height: 80, 
    borderRadius: 8, 
    marginRight: 15, 
    backgroundColor: '#eee' 
  },
  info: { 
    flex: 1, 
    justifyContent: 'center' 
  },
  name: { 
    fontSize: 16, 
    fontWeight: 'bold', 
    marginBottom: 5 
  },
  price: { 
    fontSize: 16, 
    color: 'green' 
  }
});