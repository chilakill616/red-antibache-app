import 'react-native-gesture-handler';
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { AppNavigator } from './src/navigation/AppNavigator';
import { ReportProvider } from './src/core/store/ReportStore';

export default function App() {
  return (
    <SafeAreaProvider>
      <ReportProvider>
        <NavigationContainer>
          <StatusBar style="light" />
          <AppNavigator />
        </NavigationContainer>
      </ReportProvider>
    </SafeAreaProvider>
  );
}
