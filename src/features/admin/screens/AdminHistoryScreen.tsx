import React, { useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Image,
  ListRenderItem,
} from 'react-native';
import { Theme } from '../../../core/theme';
import { useReportStore } from '../../../core/store/ReportStore';
import { ReporteBache } from '../../../domain/models';
import { getStatusColor } from '../utils/statusColors';
import {
  formatReportDate,
  formatReportTime,
  generateReportFolio,
} from '../../../core/utils/reportFormatting';
import type { AdminStackScreenProps } from '../../../navigation/types';

type Props = AdminStackScreenProps<'AdminHistory'>;

export const AdminHistoryScreen = ({ navigation }: Props) => {
  const { reports } = useReportStore();

  const sortedReports = useMemo(
    () =>
      [...reports].sort(
        (a, b) =>
          new Date(b.marca_temporal).getTime() - new Date(a.marca_temporal).getTime(),
      ),
    [reports],
  );

  const renderItem: ListRenderItem<ReporteBache> = ({ item }) => (
    <TouchableOpacity
      style={styles.card}
      onPress={() => navigation.navigate('ReportDetail', { reportId: item.id })}
      activeOpacity={0.85}
    >
      <Image source={{ uri: item.url_foto }} style={styles.thumbnail} />
      <View style={styles.cardBody}>
        <View style={styles.cardHeader}>
          <Text style={styles.folio}>{generateReportFolio(item.id)}</Text>
          <View style={[styles.badge, { backgroundColor: getStatusColor(item.estatus) }]}>
            <Text style={styles.badgeText}>{item.estatus.replace(/_/g, ' ')}</Text>
          </View>
        </View>
        <Text style={styles.address} numberOfLines={2}>
          {item.direccion_legible}
        </Text>
        <Text style={styles.meta}>
          {formatReportDate(item.marca_temporal)} · {formatReportTime(item.marca_temporal)}
        </Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Bitácora de Reportes</Text>
      <Text style={styles.subheader}>
        Historial operativo con evidencia y hora de captura
      </Text>

      <FlatList
        data={sortedReports}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <Text style={styles.emptyText}>No hay reportes registrados.</Text>
          </View>
        }
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Theme.colors.background,
    paddingHorizontal: 16,
    paddingTop: 8,
  },
  header: {
    ...Theme.typography.header,
    color: Theme.colors.primary,
    textAlign: 'center',
    marginBottom: 4,
  },
  subheader: {
    ...Theme.typography.caption,
    color: Theme.colors.textMuted,
    textAlign: 'center',
    marginBottom: 16,
  },
  listContent: { paddingBottom: 24 },
  card: {
    flexDirection: 'row',
    backgroundColor: Theme.colors.surface,
    borderRadius: 12,
    padding: 12,
    marginBottom: 12,
    alignItems: 'center',
    elevation: 1,
  },
  thumbnail: {
    width: 72,
    height: 72,
    borderRadius: 8,
    backgroundColor: '#E5E5E5',
  },
  cardBody: {
    flex: 1,
    marginLeft: 12,
    justifyContent: 'center',
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  folio: {
    ...Theme.typography.caption,
    color: Theme.colors.primary,
    fontWeight: '700',
  },
  badge: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 4,
  },
  badgeText: {
    color: '#FFF',
    fontSize: 9,
    fontWeight: 'bold',
    textTransform: 'uppercase',
  },
  address: {
    ...Theme.typography.body,
    fontSize: 14,
    color: Theme.colors.textMain,
    fontWeight: '500',
    marginBottom: 4,
  },
  meta: {
    ...Theme.typography.caption,
    color: Theme.colors.textMuted,
  },
  emptyState: {
    padding: 32,
    alignItems: 'center',
  },
  emptyText: {
    ...Theme.typography.body,
    color: Theme.colors.textMuted,
    textAlign: 'center',
  },
});
