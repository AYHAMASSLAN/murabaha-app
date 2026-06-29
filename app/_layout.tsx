import React from 'react';
import { Tabs } from 'expo-router';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { AuthProvider } from '../src/contexts/AuthContext';

export default function Layout() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <AuthProvider>
          <Tabs
          screenOptions={({ route }) => ({
            headerShown: false,
            tabBarShowLabel: true,
            tabBarActiveTintColor: '#b8860b',
            tabBarInactiveTintColor: '#555',
            tabBarIcon: ({ color, size }) => {
              const iconName =
                route.name === 'index'
                  ? 'shopping'
                  : route.name === 'calculator'
                  ? 'calculator-variant'
                  : 'account-circle-outline';
              return <MaterialCommunityIcons name={iconName} size={size} color={color} />;
            },
          })}
        >
          <Tabs.Screen name="index" options={{ title: 'Catalog' }} />
          <Tabs.Screen name="calculator" options={{ title: 'Calculator' }} />
          <Tabs.Screen name="profile" options={{ title: 'Profile' }} />
          </Tabs>
        </AuthProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}
