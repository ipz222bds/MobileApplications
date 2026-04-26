import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';

export default function HomeScreen() {
  const newsData = Array(10).fill({
    title: 'Заголовок новини',
    date: '24.04.2026',
    description: 'Короткий текст новини для перевірки списку.',
  });

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        <Text style={styles.sectionTitle}>Новини</Text>
        
        {newsData.map((item, index) => (
          <View key={index} style={styles.newsItem}>
            <View style={styles.imagePlaceholder}>
              <Text style={{ fontSize: 24, color: '#ccc' }}>🖼️</Text>
            </View>
            <View style={styles.newsContent}>
              <Text style={styles.newsTitle}>{item.title}</Text>
              <Text style={styles.newsDate}>{item.date}</Text>
              <Text style={styles.newsDescription}>{item.description}</Text>
            </View>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  scrollContainer: { padding: 15 },
  sectionTitle: { 
    fontSize: 22, 
    textAlign: 'center', 
    marginVertical: 15, 
    fontWeight: '500' 
  },
  newsItem: { flexDirection: 'row', marginBottom: 20, alignItems: 'center' },
  imagePlaceholder: { 
    width: 80, 
    height: 80, 
    backgroundColor: '#f9f9f9', 
    justifyContent: 'center', 
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#eee'
  },
  newsContent: { 
    flex: 1, 
    marginLeft: 15 
},
  newsTitle: { 
    fontSize: 16, 
    fontWeight: 'bold' 
},
  newsDate: { 
    fontSize: 12, 
    color: '#999', 
    marginBottom: 4 
},
  newsDescription: { 
    fontSize: 14, 
    color: '#444' 
},
});