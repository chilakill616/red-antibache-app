import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';
import { Theme } from '../../../core/theme';
import { useReportStore } from '../../../core/store/ReportStore';
import type { CitizenStackScreenProps } from '../../../navigation/types';

type Props = CitizenStackScreenProps<'ReportSuccess'>;

export const ReportSuccessScreen = ({ navigation, route }: Props) => {
  const { reportData } = route.params;
  const { addReport } = useReportStore();
  const hasRegisteredRef = useRef(false);

  useEffect(() => {
    if (hasRegisteredRef.current || !reportData.url_foto) return;

    hasRegisteredRef.current = true;
    addReport({
      coordenadas: reportData.coordenadas,
      direccion_legible: reportData.direccion_legible,
      url_foto: reportData.url_foto,
      marca_temporal: reportData.marca_temporal,
    });
  }, [addReport, reportData]);

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <View style={styles.iconPlaceholder}>
          <Text style={styles.checkmark}>✓</Text>
        </View>
        <Text style={styles.title}>¡Reporte enviado!</Text>
        <Text style={styles.subtitle}>
          Tu reporte fue registrado correctamente. El equipo de vialidad lo revisará pronto.
        </Text>

        {reportData.url_foto ? (
          <Image source={{ uri: reportData.url_foto }} style={styles.preview} />
        ) : (
          <View style={styles.previewPlaceholder}>
            <Text style={styles.previewPlaceholderText}>Sin vista previa</Text>
          </View>
        )}

        <Text style={styles.addressLabel}>Ubicación</Text>
        <Text style={styles.address}>{reportData.direccion_legible}</Text>
        <Text style={styles.coords}>
          Lat {reportData.coordenadas.lat.toFixed(5)}, Lng{' '}
          {reportData.coordenadas.lng.toFixed(5)}
        </Text>
      </View>

      <TouchableOpacity
        style={styles.primaryButton}
        onPress={() => navigation.popToTop()}
        activeOpacity={0.85}
      >
        <Text style={styles.primaryButtonText}>Volver al inicio</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Theme.colors.background,
    padding: 24,
    justifyContent: 'space-between',
  },
  card: {
    marginTop: 48,
    backgroundColor: Theme.colors.surface,
    borderRadius: 16,
    padding: 24,
    alignItems: 'center',
  },
  iconPlaceholder: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: Theme.colors.status.finalizado,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  checkmark: { color: '#FFF', fontSize: 36, fontWeight: 'bold' },
  title: { ...Theme.typography.header, color: Theme.colors.primary, marginBottom: 8 },
  subtitle: {
    ...Theme.typography.body,
    color: Theme.colors.textMuted,
    textAlign: 'center',
    marginBottom: 20,
  },
  preview: {
    width: '100%',
    aspectRatio: 4 / 3,
    borderRadius: 12,
    marginBottom: 16,
    backgroundColor: '#E5E5E5',
  },
  previewPlaceholder: {
    width: '100%',
    aspectRatio: 4 / 3,
    borderRadius: 12,
    marginBottom: 16,
    backgroundColor: '#E5E5E5',
    justifyContent: 'center',
    alignItems: 'center',
  },
  previewPlaceholderText: { color: Theme.colors.textMuted },
  addressLabel: {
    ...Theme.typography.caption,
    color: Theme.colors.textMuted,
    alignSelf: 'flex-start',
  },
  address: {
    ...Theme.typography.body,
    color: Theme.colors.textMain,
    fontWeight: '600',
    alignSelf: 'flex-start',
    marginTop: 4,
    marginBottom: 8,
  },
  coords: {
    ...Theme.typography.caption,
    color: Theme.colors.textMuted,
    alignSelf: 'flex-start',
  },
  primaryButton: {
    backgroundColor: Theme.colors.primary,
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 24,
  },
  primaryButtonText: { color: '#FFF', fontSize: 16, fontWeight: 'bold' },
});
