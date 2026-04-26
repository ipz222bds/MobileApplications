import * as React from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity, SafeAreaView, Platform, StatusBar } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';
import HomeScreen from './screens/HomeScreen';
import GalleryScreen from './screens/GalleryScreen';
import ProfileScreen from './screens/ProfileScreen';

const Tab = createMaterialTopTabNavigator();

function CustomTopBar({ state, descriptors, navigation }) {
  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.headerRow}>
        <Image 
          source={{ uri: 'https://osvita.ua/doc/images/guide/2/230/zhp-230_m.png' }} 
          style={styles.logo} 
          resizeMode="contain"
        />
        <Text style={styles.headerTitle}>FirstMobileApp</Text>
        <View style={{ width: 40 }} /> 
      </View>

      <View style={styles.tabBarRow}>
        {state.routes.map((route, index) => {
          const { options } = descriptors[route.key];
          const isFocused = state.index === index;

          const onPress = () => {
            const event = navigation.emit({ type: 'tabPress', target: route.key });
            if (!isFocused && !event.defaultPrevented) {
              navigation.navigate(route.name);
            }
          };

          const icons = { 'Головна': '🏠', 'Фотогалерея': '🖼️', 'Профіль': '👤' };

          return (
            <TouchableOpacity
              key={index}
              onPress={onPress}
              style={[styles.tabItem, isFocused && styles.activeTabBorder]}
            >
              <Text style={[styles.tabIcon, isFocused && styles.activeText]}>
                {icons[route.name]}
              </Text>
              <Text style={[styles.tabLabel, isFocused && styles.activeText]}>
                {route.name}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </SafeAreaView>
  );
}

export default function App() {
  return (
    <NavigationContainer>
      <View style={{ flex: 1, backgroundColor: '#fff' }}>
        <Tab.Navigator tabBar={(props) => <CustomTopBar {...props} />}>
          <Tab.Screen name="Головна" component={HomeScreen} />
          <Tab.Screen name="Фотогалерея" component={GalleryScreen} />
          <Tab.Screen name="Профіль" component={ProfileScreen} />
        </Tab.Navigator>

        <View style={styles.globalFooter}>
          <Text style={styles.footerText}>Баленко Дмитро Сергійович, ІПЗ-22-2</Text>
        </View>
      </View>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    backgroundColor: '#fff',
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0,
    borderBottomWidth: 1,
    borderBottomColor: '#ddd',
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 15,
    height: 60,
  },
  logo: { 
    width: 120, 
    height: 70 
  },
  headerTitle: { 
    fontSize: 18, 
    fontWeight: 'bold', 
    color: '#333' 
  },
  tabBarRow: { 
    flexDirection: 'row', 
    backgroundColor: '#f1f1f1' 
  },
  tabItem: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 10,
    borderBottomWidth: 2,
    borderBottomColor: 'transparent',
  },
  activeTabBorder: { 
    borderBottomColor: '#007AFF' 
  },
  tabIcon: { 
    fontSize: 18, 
    color: '#888' 
  },
  tabLabel: { 
    fontSize: 11, 
    color: '#888' 
  },
  activeText: { 
    color: '#007AFF', 
    fontWeight: 'bold' 
  },
  globalFooter: {
    padding: 12,
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: '#eee',
    backgroundColor: '#fff',
  },
  footerText: {
    fontSize: 13,
    color: '#666',
    fontStyle: 'italic',
  },
});