import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Theme } from '../core/theme';
import { LandingScreen } from '../features/citizen/screens/LandingScreen';
import { WizardLocationScreen } from '../features/citizen/screens/WizardLocationScreen';
import { WizardCameraScreen } from '../features/citizen/screens/WizardCameraScreen';
import { ReportSuccessScreen } from '../features/citizen/screens/ReportSuccessScreen';
import type { CitizenStackParamList } from './types';

const Stack = createNativeStackNavigator<CitizenStackParamList>();

export const CitizenStack = () => (
  <Stack.Navigator
    screenOptions={{
      headerStyle: { backgroundColor: Theme.colors.primary },
      headerTintColor: '#FFF',
      headerTitleStyle: { fontWeight: '700' },
    }}
  >
    <Stack.Screen
      name="Landing"
      component={LandingScreen}
      options={{ title: 'Red AntiBache', headerShown: false }}
    />
    <Stack.Screen
      name="WizardLocation"
      component={WizardLocationScreen}
      options={{ headerShown: false }}
    />
    <Stack.Screen
      name="WizardCamera"
      component={WizardCameraScreen}
      options={{ headerShown: false }}
    />
    <Stack.Screen
      name="ReportSuccess"
      component={ReportSuccessScreen}
      options={{ title: 'Resumen', headerBackVisible: false }}
    />
  </Stack.Navigator>
);
