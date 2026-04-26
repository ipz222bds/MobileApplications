import { View, Text, StyleSheet } from 'react-native';
import { Link, Stack } from 'expo-router';

export default function NotFoundScreen() {
  return (
    <>
      <Stack.Screen options={{ title: 'Помилка 404' }} />
      <View style={styles.container}>
        <Text style={styles.text}>Екран не знайдено</Text>
        <Link href="/" style={styles.link}>
          Повернутися на головну сторінку
        </Link>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    justifyContent: 'center', 
    alignItems: 'center', 
    padding: 20 
  },
  text: { 
    fontSize: 20, 
    fontWeight: 'bold', 
    marginBottom: 20 
  },
  link: { 
    color: 'blue', 
    fontSize: 16, 
    textDecorationLine: 'underline' 
  }
});