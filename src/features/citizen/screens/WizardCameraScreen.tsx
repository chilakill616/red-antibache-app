import React, { useRef, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
  Alert,
} from 'react-native';
import { CameraView, useCameraPermissions } from 'expo-camera';
import { Theme } from '../../../core/theme';
import type { CitizenStackScreenProps } from '../../../navigation/types';

type Props = CitizenStackScreenProps<'WizardCamera'>;

export const WizardCameraScreen = ({ navigation, route }: Props) => {
  const { reportData } = route.params;
  const cameraRef = useRef<CameraView>(null);
  const [permission, requestPermission] = useCameraPermissions();
  const [isCapturing, setIsCapturing] = useState(false);

  const handleCapture = async () => {
    if (!cameraRef.current || isCapturing) return;

    setIsCapturing(true);
    try {
      const photo = await cameraRef.current.takePictureAsync({
        quality: 0.8,
        skipProcessing: false,
      });

      if (!photo?.uri) {
        Alert.alert('Error', 'No se pudo capturar la fotografía. Intenta de nuevo.');
        return;
      }

      navigation.navigate('ReportSuccess', {
        reportData: {
          ...reportData,
          url_foto: photo.uri,
          marca_temporal: new Date().toISOString(),
        },
      });
    } catch {
      Alert.alert('Error', 'Ocurrió un problema al tomar la foto.');
    } finally {
      setIsCapturing(false);
    }
  };

  if (!permission) {
    return (
      <View style={styles.centerContainer}>
        <ActivityIndicator size="large" color={Theme.colors.primary} />
      </View>
    );
  }

  if (!permission.granted) {
    return (
      <View style={styles.centerContainer}>
        <Text style={styles.permissionText}>
          Necesitamos acceso a la cámara para capturar evidencia en vivo. La galería no está
          permitida para garantizar la autenticidad del reporte.
        </Text>
        <TouchableOpacity style={styles.permissionButton} onPress={requestPermission}>
          <Text style={styles.permissionButtonText}>Permitir cámara</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Paso 2: Evidencia</Text>
        <Text style={styles.headerSubtitle}>
          Toma la foto en el lugar. No se permite subir desde galería.
        </Text>
      </View>

      <View style={styles.cameraWrapper}>
        <CameraView ref={cameraRef} style={styles.camera} facing="back" />
        <View style={styles.frameOverlay} pointerEvents="none">
          <View style={styles.frameCorner} />
        </View>
      </View>

      <View style={styles.footer}>
        <Text style={styles.hint} numberOfLines={2}>
          {reportData.direccion_legible}
        </Text>
        <TouchableOpacity
          style={[styles.captureButton, isCapturing && styles.captureDisabled]}
          onPress={handleCapture}
          disabled={isCapturing}
          activeOpacity={0.85}
        >
          {isCapturing ? (
            <ActivityIndicator color="#FFF" />
          ) : (
            <Text style={styles.captureText}>Capturar evidencia</Text>
          )}
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000' },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
    backgroundColor: Theme.colors.background,
  },
  permissionText: {
    ...Theme.typography.body,
    color: Theme.colors.textMain,
    textAlign: 'center',
    marginBottom: 24,
  },
  permissionButton: {
    backgroundColor: Theme.colors.primary,
    paddingVertical: 14,
    paddingHorizontal: 24,
    borderRadius: 12,
  },
  permissionButtonText: { color: '#FFF', fontWeight: 'bold', fontSize: 16 },
  header: {
    backgroundColor: Theme.colors.primary,
    paddingTop: 56,
    paddingBottom: 16,
    paddingHorizontal: 20,
  },
  headerTitle: { color: '#FFF', ...Theme.typography.header },
  headerSubtitle: { color: '#F4F4F4', ...Theme.typography.body, marginTop: 4 },
  cameraWrapper: { flex: 1, position: 'relative' },
  camera: { flex: 1 },
  frameOverlay: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'center',
    alignItems: 'center',
  },
  frameCorner: {
    width: '80%',
    aspectRatio: 4 / 3,
    borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.7)',
    borderRadius: 8,
  },
  footer: {
    backgroundColor: Theme.colors.surface,
    padding: 20,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
  },
  hint: {
    ...Theme.typography.caption,
    color: Theme.colors.textMuted,
    marginBottom: 16,
    textAlign: 'center',
  },
  captureButton: {
    backgroundColor: Theme.colors.primary,
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  captureDisabled: { opacity: 0.7 },
  captureText: { color: '#FFF', fontSize: 16, fontWeight: 'bold' },
});
