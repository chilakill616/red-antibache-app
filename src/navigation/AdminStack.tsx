import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Theme } from '../core/theme';
import { AdminDashboardScreen } from '../features/admin/screens/AdminDashboardScreen';
import { AdminHistoryScreen } from '../features/admin/screens/AdminHistoryScreen';
import { AdminMapScreen } from '../features/admin/screens/AdminMapScreen';
import { ReportDetailScreen } from '../features/admin/screens/ReportDetailScreen';
import type { AdminStackParamList } from './types';

const Stack = createNativeStackNavigator<AdminStackParamList>();

export const AdminStack = () => (
  <Stack.Navigator
    screenOptions={{
      headerStyle: { backgroundColor: Theme.colors.primary },
      headerTintColor: '#FFF',
      headerTitleStyle: { fontWeight: '700' },
    }}
  >
    <Stack.Screen
      name="AdminDashboard"
      component={AdminDashboardScreen}
      options={{ title: 'Panel de Gestión' }}
    />
    <Stack.Screen
      name="AdminHistory"
      component={AdminHistoryScreen}
      options={{ title: 'Bitácora' }}
    />
    <Stack.Screen
      name="AdminMap"
      component={AdminMapScreen}
      options={{ title: 'Mapa de Reportes' }}
    />
    <Stack.Screen
      name="ReportDetail"
      component={ReportDetailScreen}
      options={{ title: 'Detalle del Reporte' }}
    />
  </Stack.Navigator>
);
