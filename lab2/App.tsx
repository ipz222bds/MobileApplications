import 'react-native-gesture-handler';
import React from 'react';
import { NavigationContainer, DrawerActions } from '@react-navigation/native';
import { createDrawerNavigator, DrawerContentComponentProps, DrawerContentScrollView, DrawerItemList } from '@react-navigation/drawer';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { View, Text, StyleSheet, Pressable, Image } from 'react-native';

import FeedScreen from './screens/FeedScreen';
import ArticleView from './screens/ArticleView';
import PeopleScreen from './screens/PeopleScreen';
import { AppNavParams } from './types';

const AppStack = createNativeStackNavigator<AppNavParams>();
const RootDrawer = createDrawerNavigator();

const SidebarMenu = (props: DrawerContentComponentProps) => {
    return (
        <DrawerContentScrollView {...props} style={styles.sidebarBg}>
            <View style={styles.profileBox}>
                <Image 
                    source={require("./assets/1.jpg")} 
                    style={styles.circleAvatar}
                />
                <Text style={styles.studentName}>Баленко Дмитро Сергійович</Text>
                <Text style={styles.studentId}>Група ІПЗ-22-2</Text>
            </View>
            <DrawerItemList {...props} />
        </DrawerContentScrollView>
    );
};

function StackController() {
    return (
        <AppStack.Navigator
            screenOptions={{
                headerStyle: { backgroundColor: '#0B0B12' },
                headerTintColor: '#00E5FF',
                headerTitleStyle: { fontWeight: 'bold' },
            }}
        >
            <AppStack.Screen 
                name="Feed" 
                component={FeedScreen} 
                options={({ navigation }) => ({
                    title: 'TECH RADAR',
                    headerLeft: () => (
                        <Pressable 
                            onPress={() => navigation.dispatch(DrawerActions.openDrawer())}
                            style={{ marginRight: 15 }}
                        >
                            <Text style={styles.menuIcon}>☷</Text>
                        </Pressable>
                    )
                })}
            />
            <AppStack.Screen 
                name="ArticleView" 
                component={ArticleView} 
                options={({ route, navigation }) => ({ 
                    title: route.params?.itemData?.title || 'Деталі',
                    headerRight: () => (
                        <Pressable onPress={() => navigation.dispatch(DrawerActions.openDrawer())}>
                            <Text style={styles.menuIcon}>☷</Text>
                        </Pressable>
                    )
                })} 
            />
        </AppStack.Navigator>
    );
}

export default function App() {
    return (
        <NavigationContainer>
            <RootDrawer.Navigator 
                drawerContent={(props) => <SidebarMenu {...props} />}
                screenOptions={{
                    drawerActiveTintColor: '#00E5FF',
                    drawerInactiveTintColor: '#A0A0B5',
                    headerStyle: { backgroundColor: '#0B0B12' },
                    headerTintColor: '#00E5FF',
                }}
            >
                <RootDrawer.Screen 
                    name="Dashboard" 
                    component={StackController} 
                    options={{ title: 'Стрічка', headerShown: false }} 
                />
                <RootDrawer.Screen
                    name="Team"
                    component={PeopleScreen}
                    options={{ title: 'Команда' }}
                />
            </RootDrawer.Navigator>
        </NavigationContainer>
    );
}

const styles = StyleSheet.create({
    sidebarBg: { backgroundColor: '#15151F' },
    profileBox: {
        padding: 30,
        alignItems: 'center',
        borderBottomWidth: 1,
        borderColor: '#3A3A52',
        marginBottom: 20,
    },
    circleAvatar: {
        width: 80,
        height: 80,
        borderRadius: 40,
        borderWidth: 2,
        borderColor: '#00E5FF',
        marginBottom: 15,
        resizeMode: 'cover',
    },
    studentName: { 
      fontSize: 18, 
      fontWeight: 'bold', 
      color: '#FFF',
      textAlign: 'center'
    },
    studentId: { 
      fontSize: 14, 
      color: '#00E5FF', 
      marginTop: 5 
    },
    menuIcon: { 
      fontSize: 28, 
      color: '#00E5FF' 
    },
});