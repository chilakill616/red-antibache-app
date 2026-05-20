import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';
import MapView, { Marker } from 'react-native-maps';
import { Theme } from '../../../core/theme';
import { ReporteBache } from '../../../domain/models';
import { useReportStore } from '../../../core/store/ReportStore';
import { getStatusColor } from '../utils/statusColors';
import { formatReportTime } from '../../../core/utils/reportFormatting';
import type { AdminStackScreenProps } from '../../../navigation/types';

type Props = AdminStackScreenProps<'AdminMap'>;

const INITIAL_REGION = {
  latitude: 19.0414,
  longitude: -98.1963,
  latitudeDelta: 0.03,
  longitudeDelta: 0.03,
};

export const AdminMapScreen = ({ navigation }: Props) => {
  const { reports } = useReportStore();
  const [selectedReport, setSelectedReport] = useState<ReporteBache | null>(null);

  const handleMarkerPress = (report: ReporteBache) => {
    setSelectedReport(report);
  };

  const handleViewDetails = () => {
    if (selectedReport) {
      navigation.navigate('ReportDetail', { reportId: selectedReport.id });
    }
  };

  return (
    <View style={styles.container}>
      <MapView
        style={styles.map}
        initialRegion={INITIAL_REGION}
        onPress={() => setSelectedReport(null)}
      >
        {reports.map((report) => (
          <Marker
            key={report.id}
            coordinate={{
              latitude: report.coordenadas.lat,
              longitude: report.coordenadas.lng,
            }}
            pinColor={getStatusColor(report.estatus)}
            onPress={(e) => {
              e.stopPropagation();
              handleMarkerPress(report);
            }}
          />
        ))}
      </MapView>

      {selectedReport && (
        <View style={styles.previewCard}>
          <View style={styles.previewContent}>
            <Image source={{ uri: selectedReport.url_foto }} style={styles.thumbnail} />
            <View style={styles.details}>
              <View
                style={[styles.badge, { backgroundColor: getStatusColor(selectedReport.estatus) }]}
              >
                <Text style={styles.badgeText}>
                  {selectedReport.estatus.replace('_', ' ')}
                </Text>
              </View>
              <Text style={styles.address} numberOfLines={2}>
                {selectedReport.direccion_legible}
              </Text>
              <Text style={styles.date}>{formatReportTime(selectedReport.marca_temporal)}</Text>
            </View>
          </View>

          <TouchableOpacity style={styles.actionButton} onPress={handleViewDetails}>
            <Text style={styles.actionButtonText}>Gestionar Reporte</Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Theme.colors.background },
  map: { ...StyleSheet.absoluteFillObject },
  previewCard: {
    position: 'absolute',
    bottom: 24,
    left: 16,
    right: 16,
    backgroundColor: '#FFF',
    borderRadius: 16,
    padding: 16,
    elevation: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
  },
  previewContent: {
    flexDirection: 'row',
    marginBottom: 16,
  },
  thumbnail: {
    width: 80,
    height: 80,
    borderRadius: 8,
    backgroundColor: '#E5E5E5',
  },
  details: {
    flex: 1,
    marginLeft: 12,
    justifyContent: 'center',
  },
  badge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
    marginBottom: 8,
  },
  badgeText: {
    color: '#FFF',
    fontSize: 10,
    fontWeight: 'bold',
  },
  address: {
    ...Theme.typography.body,
    color: Theme.colors.textMain,
    fontWeight: '600',
    marginBottom: 4,
  },
  date: {
    ...Theme.typography.caption,
    color: Theme.colors.textMuted,
  },
  actionButton: {
    backgroundColor: Theme.colors.primary,
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  actionButtonText: {
    color: '#FFF',
    fontWeight: 'bold',
    fontSize: 14,
  },
});
