import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { RoleSelectionScreen } from '../features/common/screens/RoleSelectionScreen';
import { LoginScreen } from '../features/admin/screens/LoginScreen';
import { CitizenStack } from './CitizenStack';
import { AdminStack } from './AdminStack';
import type { RootStackParamList } from './types';

const Stack = createNativeStackNavigator<RootStackParamList>();

export const AppNavigator = () => (
  <Stack.Navigator screenOptions={{ headerShown: false }}>
    <Stack.Screen name="RoleSelection" component={RoleSelectionScreen} />
    <Stack.Screen name="CitizenFlow" component={CitizenStack} />
    <Stack.Screen name="AdminLogin" component={LoginScreen} />
    <Stack.Screen name="AdminFlow" component={AdminStack} />
  </Stack.Navigator>
);
