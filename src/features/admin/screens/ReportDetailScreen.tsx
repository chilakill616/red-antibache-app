import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
  Alert,
} from 'react-native';
import { Picker } from '@react-native-picker/picker';
import { Theme } from '../../../core/theme';
import { EstatusBache } from '../../../domain/models';
import { useReportStore } from '../../../core/store/ReportStore';
import { getStatusColor } from '../utils/statusColors';
import { ZoomableEvidenceImage } from '../components/ZoomableEvidenceImage';
import {
  formatReportDate,
  formatReportTime,
  generateReportFolio,
} from '../../../core/utils/reportFormatting';
import type { AdminStackScreenProps } from '../../../navigation/types';

type Props = AdminStackScreenProps<'ReportDetail'>;

export const ReportDetailScreen = ({ route, navigation }: Props) => {
  const { reportId } = route.params;
  const { getReportById, updateReportStatus } = useReportStore();

  const report = getReportById(reportId);
  const [selectedStatus, setSelectedStatus] = useState<EstatusBache>(
    report?.estatus ?? EstatusBache.EN_ESPERA,
  );
  const [isUpdating, setIsUpdating] = useState(false);

  useEffect(() => {
    if (report) {
      setSelectedStatus(report.estatus);
    }
  }, [report?.estatus, report?.id]);

  const handleUpdateStatus = () => {
    if (!report || selectedStatus === report.estatus) return;

    setIsUpdating(true);
    updateReportStatus(reportId, selectedStatus);

    setTimeout(() => {
      setIsUpdating(false);
      Alert.alert(
        'Estatus Actualizado',
        'El estado del reporte ha sido modificado exitosamente.',
        [{ text: 'OK', onPress: () => navigation.goBack() }],
      );
    }, 400);
  };

  if (!report) {
    return (
      <View style={styles.centerContainer}>
        <ActivityIndicator size="large" color={Theme.colors.primary} />
        <Text style={styles.loadingText}>Reporte no encontrado</Text>
      </View>
    );
  }

  const folio = generateReportFolio(report.id);

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.scrollContent}>
      <Text style={styles.screenTitle}>Centro de Inspección</Text>
      <Text style={styles.folioTitle}>{folio}</Text>

      <View style={styles.photoSection}>
        <ZoomableEvidenceImage uri={report.url_foto} />
        <Text style={styles.zoomHint}>Pellizca o usa +/− para acercar la evidencia</Text>
      </View>

      <View style={styles.metadataCard}>
        <Text style={styles.sectionTitle}>Información de Captura</Text>
        <View style={styles.metadataRow}>
          <Text style={styles.metadataLabel}>Fecha</Text>
          <Text style={styles.metadataValue}>{formatReportDate(report.marca_temporal)}</Text>
        </View>
        <View style={styles.metadataRow}>
          <Text style={styles.metadataLabel}>Hora</Text>
          <Text style={styles.metadataValue}>{formatReportTime(report.marca_temporal)}</Text>
        </View>
        <View style={styles.metadataRow}>
          <Text style={styles.metadataLabel}>Folio</Text>
          <Text style={styles.metadataValue}>{folio}</Text>
        </View>
      </View>

      <View style={styles.detailsSection}>
        <Text style={styles.sectionTitle}>Ubicación del Bache</Text>
        <Text style={styles.addressText}>{report.direccion_legible}</Text>
        <Text style={styles.coordText}>
          Lat: {report.coordenadas.lat.toFixed(6)}, Lng: {report.coordenadas.lng.toFixed(6)}
        </Text>
      </View>

      <View style={styles.managementSection}>
        <Text style={styles.sectionTitle}>Gestión de Estatus</Text>

        <View style={styles.pickerContainer}>
          <Picker
            selectedValue={selectedStatus}
            onValueChange={(itemValue) => setSelectedStatus(itemValue as EstatusBache)}
            style={styles.picker}
            dropdownIconColor={Theme.colors.primary}
          >
            <Picker.Item label="En Espera" value={EstatusBache.EN_ESPERA} />
            <Picker.Item label="En Inspección" value={EstatusBache.EN_INSPECCION} />
            <Picker.Item label="Programado / En Obra" value={EstatusBache.PROGRAMADO} />
            <Picker.Item label="Finalizado" value={EstatusBache.FINALIZADO} />
          </Picker>
        </View>

        <View style={styles.previewRow}>
          <Text style={styles.previewLabel}>Nuevo color asignado:</Text>
          <View style={[styles.badgeIndicator, { backgroundColor: getStatusColor(selectedStatus) }]} />
        </View>

        <TouchableOpacity
          style={[
            styles.updateButton,
            (isUpdating || selectedStatus === report.estatus) && styles.buttonDisabled,
          ]}
          onPress={handleUpdateStatus}
          disabled={isUpdating || selectedStatus === report.estatus}
        >
          {isUpdating ? (
            <ActivityIndicator size="small" color="#FFF" />
          ) : (
            <Text style={styles.buttonText}>
              {selectedStatus === report.estatus ? 'Sin Cambios' : 'Guardar Actualización'}
            </Text>
          )}
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Theme.colors.background },
  scrollContent: { paddingBottom: 40 },
  centerContainer: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  loadingText: { marginTop: 12, ...Theme.typography.body, color: Theme.colors.textMuted },
  screenTitle: {
    ...Theme.typography.header,
    fontSize: 20,
    color: Theme.colors.primary,
    textAlign: 'center',
    marginTop: 8,
    marginBottom: 4,
  },
  folioTitle: {
    ...Theme.typography.caption,
    color: Theme.colors.textMuted,
    textAlign: 'center',
    marginBottom: 16,
    fontWeight: '600',
  },
  photoSection: {
    marginHorizontal: 16,
    borderRadius: 12,
    overflow: 'hidden',
    marginBottom: 8,
  },
  zoomHint: {
    ...Theme.typography.caption,
    color: Theme.colors.textMuted,
    textAlign: 'center',
    marginBottom: 16,
    marginTop: 8,
  },
  metadataCard: {
    marginHorizontal: 16,
    backgroundColor: Theme.colors.surface,
    borderRadius: 12,
    padding: 20,
    marginBottom: 16,
  },
  sectionTitle: {
    ...Theme.typography.header,
    fontSize: 18,
    color: Theme.colors.primary,
    marginBottom: 12,
    textAlign: 'left',
  },
  metadataRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E5E5',
  },
  metadataLabel: {
    ...Theme.typography.caption,
    color: Theme.colors.textMuted,
    fontWeight: '600',
  },
  metadataValue: {
    ...Theme.typography.body,
    color: Theme.colors.textMain,
    fontWeight: '500',
    textAlign: 'right',
    flex: 1,
    marginLeft: 16,
  },
  detailsSection: {
    marginHorizontal: 16,
    padding: 20,
    backgroundColor: '#FFF',
    borderRadius: 12,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#E5E5E5',
  },
  addressText: {
    ...Theme.typography.body,
    color: Theme.colors.textMain,
    fontWeight: '500',
    marginBottom: 4,
  },
  coordText: {
    ...Theme.typography.caption,
    color: Theme.colors.textMuted,
    fontFamily: 'monospace',
  },
  managementSection: {
    marginHorizontal: 16,
    padding: 20,
    backgroundColor: Theme.colors.surface,
    borderRadius: 12,
  },
  pickerContainer: {
    backgroundColor: '#FFF',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#D1D1D1',
    marginBottom: 16,
    overflow: 'hidden',
  },
  picker: { height: 50, width: '100%' },
  previewRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 24 },
  previewLabel: { ...Theme.typography.caption, color: Theme.colors.textMuted, marginRight: 8 },
  badgeIndicator: { width: 16, height: 16, borderRadius: 8 },
  updateButton: {
    backgroundColor: Theme.colors.primary,
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'center',
  },
  buttonDisabled: { backgroundColor: '#AFAFAF' },
  buttonText: { color: '#FFF', fontSize: 16, fontWeight: 'bold' },
});
