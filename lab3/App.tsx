import 'react-native-gesture-handler';
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { ThemeProvider } from 'styled-components/native';
import { Ionicons } from '@expo/vector-icons';
import Playground from './screens/Playground';
import Achievements from './screens/Achievements';
import Options from './screens/Options';
import { AppThemeProvider, useAppColors } from './contexts/AppThemeProvider';

const Tab = createBottomTabNavigator();

const AppNavigator = () => {
  const { colors } = useAppColors();

  return (
    <ThemeProvider theme={colors}>
      <NavigationContainer>
        <Tab.Navigator
          screenOptions={({ route }) => ({
            headerShown: false, 
            tabBarIcon: ({ focused, color, size }) => {
              let iconName;

              if (route.name === 'Playground') {
                iconName = focused ? 'game-controller' : 'game-controller-outline';
              } else if (route.name === 'Achievements') {
                iconName = focused ? 'trophy' : 'trophy-outline';
              } else if (route.name === 'Options') {
                iconName = focused ? 'settings' : 'settings-outline';
              }

              return <Ionicons name={iconName as any} size={size} color={color} />;
            },
            tabBarActiveTintColor: colors.primaryAccent,
            tabBarInactiveTintColor: colors.textMuted,
            tabBarStyle: {
              backgroundColor: colors.surface,
              borderTopWidth: 0,
              elevation: 10,
              shadowColor: colors.primaryAccent,
              shadowOffset: { width: 0, height: -4 },
              shadowOpacity: 0.1,
              shadowRadius: 10,
            },
          })}
        >
          <Tab.Screen 
            name="Playground" 
            component={Playground} 
            options={{ tabBarLabel: 'Орбіта' }} 
          />
          <Tab.Screen 
            name="Achievements" 
            component={Achievements} 
            options={{ tabBarLabel: 'Бейджі' }} 
          />
          <Tab.Screen 
            name="Options" 
            component={Options} 
            options={{ tabBarLabel: 'Опції' }} 
          />
        </Tab.Navigator>
      </NavigationContainer>
    </ThemeProvider>
  );
};

export default function App() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <AppThemeProvider>
        <AppNavigator />
      </AppThemeProvider>
    </GestureHandlerRootView>
  );
}