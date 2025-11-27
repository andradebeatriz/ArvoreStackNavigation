import React, { useState } from 'react';
import { NavigationContainer, DefaultTheme, DarkTheme } from '@react-navigation/native';
import { createDrawerNavigator } from '@react-navigation/drawer';
import { createStackNavigator } from '@react-navigation/stack';
import MainTabNavigator from './src/navigation/MainTabNavigator';
import SobreScreen from './src/screens/SobreScreen';
import ConfiguracoesScreen from './src/screens/ConfiguracoesScreen';
import { ThemeContext } from './src/context/ThemeContext';

const Drawer = createDrawerNavigator();
const Stack = createStackNavigator();

// Temas customizados
const CustomLightTheme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    primary: '#2E7D32',
    background: '#F5F5F5',
    card: '#FFFFFF',
    text: '#333333',
    border: '#E0E0E0',
  },
};

const CustomDarkTheme = {
  ...DarkTheme,
  colors: {
    ...DarkTheme.colors,
    primary: '#4CAF50',
    background: '#121212',
    card: '#1E1E1E',
    text: '#FFFFFF',
    border: '#333333',
  },
};

function DrawerNavigator() {
  return (
    <Drawer.Navigator 
      initialRouteName="Principal"
      screenOptions={{
        headerStyle: {
          backgroundColor: '#2E7D32',
        },
        headerTintColor: '#fff',
        drawerStyle: {
          backgroundColor: '#E8F5E8',
        },
        drawerActiveTintColor: '#2E7D32',
        drawerInactiveTintColor: '#666',
      }}
    >
      <Drawer.Screen 
        name="Principal" 
        component={MainTabNavigator}
        options={{ title: 'Árvores' }}
      />
      <Drawer.Screen 
        name="Sobre" 
        component={SobreScreen}
        options={{ title: 'Sobre' }}
      />
      <Drawer.Screen 
        name="Configuracoes" 
        component={ConfiguracoesScreen}
        options={{ title: 'Configurações' }}
      />
    </Drawer.Navigator>
  );
}

export default function App() {
  const [isDarkTheme, setIsDarkTheme] = useState(false);

  const toggleTheme = () => {
    setIsDarkTheme(!isDarkTheme);
  };

  const themeContextValue = {
    isDarkTheme,
    toggleTheme,
  };

  return (
    <ThemeContext.Provider value={themeContextValue}>
      <NavigationContainer theme={isDarkTheme ? CustomDarkTheme : CustomLightTheme}>
        <DrawerNavigator />
      </NavigationContainer>
    </ThemeContext.Provider>
  );
}