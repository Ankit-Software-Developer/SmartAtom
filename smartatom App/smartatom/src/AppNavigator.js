import React, { useMemo, useState } from 'react';
import { NavigationContainer, DefaultTheme } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Icon from 'react-native-vector-icons/Ionicons';
import { makeTheme } from './ui/theme';
import { ThemeProvider, useTheme } from './ui/ThemeProvider';

import { AuthProvider, useAuth } from './auth/AuthProvider';

// App screens
import DashboardScreen from './screens/DashboardScreen';
import DevicesScreen from './screens/DevicesScreen';
import DeviceDetailsScreen from './screens/DeviceDetailsScreen';
import RoomsScreen from './screens/RoomsScreen';
import RoomDetailsScreen from './screens/RoomDetailsScreen';
import EnergyScreen from './screens/EnergyScreen';
import AutomationsScreen from './screens/AutomationsScreen';
import NotificationsScreen from './screens/NotificationsScreen';
import ProfileScreen from './screens/ProfileScreen';

// Auth screens
import LoginScreen from './screens/auth/LoginScreen';
import RegisterScreen from './screens/auth/RegisterScreen';
import ForgotPasswordScreen from './screens/auth/ForgotPasswordScreen';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

function AppTabs({ theme }) {
  return (
    <Tab.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: theme.bg },
        headerShadowVisible: false,
        headerTitleStyle: { color: theme.text, fontWeight: '900' },
        tabBarStyle: {
          backgroundColor: theme.bg,
          borderTopColor: theme.border,
        },
        tabBarActiveTintColor: theme.link,
        tabBarInactiveTintColor: theme.muted,
      }}
    >
      <Tab.Screen
        name="Home"
        options={{
          tabBarIcon: ({ color, size }) => (
            <Icon name="grid-outline" size={size} color={color} />
          ),
        }}
      >
        {props => <DashboardScreen {...props} theme={theme} />}
      </Tab.Screen>

      <Tab.Screen
        name="Devices"
        options={{
          tabBarIcon: ({ color, size }) => (
            <Icon name="power-outline" size={size} color={color} />
          ),
        }}
      >
        {props => <DevicesScreen {...props} theme={theme} />}
      </Tab.Screen>

      <Tab.Screen
        name="Rooms"
        options={{
          tabBarIcon: ({ color, size }) => (
            <Icon name="home-outline" size={size} color={color} />
          ),
        }}
      >
        {props => <RoomsScreen {...props} theme={theme} />}
      </Tab.Screen>

      <Tab.Screen
        name="Energy"
        options={{
          tabBarIcon: ({ color, size }) => (
            <Icon name="flash-outline" size={size} color={color} />
          ),
        }}
      >
        {props => <EnergyScreen {...props} theme={theme} />}
      </Tab.Screen>

      <Tab.Screen
        name="Profile"
        options={{
          tabBarIcon: ({ color, size }) => (
            <Icon name="person-outline" size={size} color={color} />
          ),
        }}
      >
        {props => <ProfileScreen {...props} theme={theme} />}
      </Tab.Screen>
    </Tab.Navigator>
  );
}

function AppStack({ theme }) {
  return (
    <Stack.Navigator>
      <Stack.Screen name="Root" options={{ headerShown: false }}>
        {props => <AppTabs {...props} theme={theme} />}
      </Stack.Screen>

      <Stack.Screen name="DeviceDetails" options={{ headerTitle: 'Device' }}>
        {props => <DeviceDetailsScreen {...props} theme={theme} />}
      </Stack.Screen>

      <Stack.Screen name="RoomDetails" options={{ headerTitle: 'Room' }}>
        {props => <RoomDetailsScreen {...props} theme={theme} />}
      </Stack.Screen>

      <Stack.Screen name="Automations" options={{ headerTitle: 'Automations' }}>
        {props => <AutomationsScreen {...props} theme={theme} />}
      </Stack.Screen>

      <Stack.Screen
        name="Notifications"
        options={{ headerTitle: 'Notifications' }}
      >
        {props => <NotificationsScreen {...props} theme={theme} />}
      </Stack.Screen>
    </Stack.Navigator>
  );
}

function AuthStack({ theme }) {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: theme.bg },
        headerShadowVisible: false,
        headerTitleStyle: { color: theme.text, fontWeight: '900' },
        contentStyle: { backgroundColor: theme.bg },
      }}
    >
      <Stack.Screen name="Login" options={{ title: 'Welcome' }}>
        {props => <LoginScreen {...props} theme={theme} />}
      </Stack.Screen>

      <Stack.Screen name="Register" options={{ title: 'Create Account' }}>
        {props => <RegisterScreen {...props} theme={theme} />}
      </Stack.Screen>

      <Stack.Screen name="Forgot" options={{ title: 'Reset Password' }}>
        {props => <ForgotPasswordScreen {...props} theme={theme} />}
      </Stack.Screen>
    </Stack.Navigator>
  );
}

function Root() {
  const { theme, ready } = useTheme();
  // const [mode] = useState('light'); // keep light by default; you can add global toggle later
  // const theme = useMemo(() => makeTheme(mode), [mode]);
  const navTheme = useMemo(
    () => ({
      ...DefaultTheme,
      colors: { ...DefaultTheme.colors, background: theme.bg },
    }),
    [theme.bg],
  );

  const { loading, user } = useAuth();

  if (loading) return null; // You can add a splash screen here

  return (
    <NavigationContainer theme={navTheme}>
      {user ? <AppStack theme={theme} /> : <AuthStack theme={theme} />}
    </NavigationContainer>
  );
}

export default function AppNavigator() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <Root />
      </AuthProvider>
    </ThemeProvider>
  );
}
