import React from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity } from 'react-native';
import { CommonActions } from '@react-navigation/native';
import { Theme } from '../../../core/theme';
import { useReportStats } from '../../../core/store/ReportStore';
import type { AdminStackScreenProps, RootStackParamList } from '../../../navigation/types';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';

type Props = AdminStackScreenProps<'AdminDashboard'>;

type StatCardProps = {
  title: string;
  value: number;
  color: string;
};

export const AdminDashboardScreen = ({ navigation }: Props) => {
  const stats = useReportStats();

  const handleLogout = () => {
    const rootNavigation =
      navigation.getParent<NativeStackNavigationProp<RootStackParamList>>();

    rootNavigation?.dispatch(
      CommonActions.reset({
        index: 0,
        routes: [{ name: 'RoleSelection' }],
      }),
    );
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.topBar}>
        <Text style={styles.header}>Panel de Gestión Vial</Text>
        <TouchableOpacity style={styles.logoutButton} onPress={handleLogout} activeOpacity={0.85}>
          <Text style={styles.logoutText}>Cerrar Sesión</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.statsGrid}>
        <StatCard title="Total Histórico" value={stats.total} color={Theme.colors.primary} />
        <StatCard title="En Espera" value={stats.espera} color={Theme.colors.status.espera} />
        <StatCard
          title="En Inspección / Obra"
          value={stats.inspeccionObra}
          color={Theme.colors.status.obra}
        />
        <StatCard
          title="Finalizados"
          value={stats.finalizados}
          color={Theme.colors.status.finalizado}
        />
      </View>

      <TouchableOpacity
        style={styles.actionCard}
        onPress={() => navigation.navigate('AdminHistory')}
        activeOpacity={0.85}
      >
        <Text style={styles.actionTitle}>Bitácora de Reportes</Text>
        <Text style={styles.actionDesc}>Historial con miniatura y hora de captura →</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.mapPlaceholder}
        onPress={() => navigation.navigate('AdminMap')}
        activeOpacity={0.85}
      >
        <Text style={styles.mapText}>Ver mapa de reportes activos →</Text>
      </TouchableOpacity>
    </ScrollView>
  );
};

const StatCard = ({ title, value, color }: StatCardProps) => (
  <View style={[styles.card, { borderLeftColor: color }]}>
    <Text style={styles.cardTitle}>{title}</Text>
    <Text style={[styles.cardValue, { color }]}>{value}</Text>
  </View>
);

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Theme.colors.background, padding: 16 },
  topBar: { marginTop: 40, marginBottom: 20 },
  header: { ...Theme.typography.header, color: Theme.colors.primary, marginBottom: 12 },
  logoutButton: {
    alignSelf: 'flex-start',
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: Theme.colors.primary,
  },
  logoutText: { ...Theme.typography.caption, color: Theme.colors.primary, fontWeight: '600' },
  statsGrid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
  card: {
    width: '48%',
    backgroundColor: Theme.colors.surface,
    padding: 16,
    borderRadius: 8,
    marginBottom: 16,
    borderLeftWidth: 4,
    elevation: 1,
  },
  cardTitle: { ...Theme.typography.caption, color: Theme.colors.textMuted },
  cardValue: { fontSize: 28, fontWeight: 'bold', marginTop: 8 },
  actionCard: {
    backgroundColor: Theme.colors.surface,
    borderRadius: 12,
    padding: 20,
    marginBottom: 12,
    borderLeftWidth: 4,
    borderLeftColor: Theme.colors.primary,
  },
  actionTitle: {
    ...Theme.typography.body,
    color: Theme.colors.primary,
    fontWeight: '700',
    marginBottom: 4,
  },
  actionDesc: {
    ...Theme.typography.caption,
    color: Theme.colors.textMuted,
  },
  mapPlaceholder: {
    height: 300,
    backgroundColor: '#E5E5E5',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 10,
  },
  mapText: { ...Theme.typography.body, color: Theme.colors.primary, fontWeight: '600' },
});
