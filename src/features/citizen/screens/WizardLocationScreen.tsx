import React, { useState, useRef, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
  TextInput,
  Alert,
  Platform,
} from 'react-native';
import MapView, { Region } from 'react-native-maps';
import * as Location from 'expo-location';
import { Theme } from '../../../core/theme';
import {
  simulateForwardGeocoding,
  simulateReverseGeocoding,
} from '../../../core/services/geocoding';
import type { CitizenStackScreenProps } from '../../../navigation/types';

type Props = CitizenStackScreenProps<'WizardLocation'>;

const INITIAL_REGION: Region = {
  latitude: 19.0414,
  longitude: -98.1963,
  latitudeDelta: 0.015,
  longitudeDelta: 0.015,
};

const FOCUSED_DELTA = 0.005;
const MAP_ANIMATION_MS = 1000;

const GpsCrosshairIcon = () => (
  <View style={gpsIconStyles.wrapper}>
    <View style={gpsIconStyles.ring} />
    <View style={gpsIconStyles.dot} />
    <View style={gpsIconStyles.lineH} />
    <View style={gpsIconStyles.lineV} />
  </View>
);

const gpsIconStyles = StyleSheet.create({
  wrapper: {
    width: 22,
    height: 22,
    justifyContent: 'center',
    alignItems: 'center',
  },
  ring: {
    position: 'absolute',
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: '#FFF',
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#FFF',
  },
  lineH: {
    position: 'absolute',
    width: 22,
    height: 2,
    backgroundColor: '#FFF',
    opacity: 0.9,
  },
  lineV: {
    position: 'absolute',
    width: 2,
    height: 22,
    backgroundColor: '#FFF',
    opacity: 0.9,
  },
});

export const WizardLocationScreen = ({ navigation }: Props) => {
  const [address, setAddress] = useState<string>('Buscando ubicación...');
  const [isGeocoding, setIsGeocoding] = useState<boolean>(true);
  const [isLocating, setIsLocating] = useState(false);
  const [isSearching, setIsSearching] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [currentCoords, setCurrentCoords] = useState({
    lat: INITIAL_REGION.latitude,
    lng: INITIAL_REGION.longitude,
  });

  const mapRef = useRef<MapView>(null);

  const handleRegionChangeComplete = useCallback(async (region: Region) => {
    setIsGeocoding(true);
    setCurrentCoords({ lat: region.latitude, lng: region.longitude });

    try {
      const legibleAddress = await simulateReverseGeocoding(region.latitude, region.longitude);
      setAddress(legibleAddress);
    } catch {
      setAddress('No se pudo obtener la dirección. Verifica tu conexión.');
    } finally {
      setIsGeocoding(false);
    }
  }, []);

  const flyToCoordinates = useCallback((lat: number, lng: number) => {
    mapRef.current?.animateToRegion(
      {
        latitude: lat,
        longitude: lng,
        latitudeDelta: FOCUSED_DELTA,
        longitudeDelta: FOCUSED_DELTA,
      },
      MAP_ANIMATION_MS,
    );
  }, []);

  useEffect(() => {
    void handleRegionChangeComplete(INITIAL_REGION);
  }, [handleRegionChangeComplete]);

  const handleGpsLocate = async () => {
    setIsLocating(true);

    try {
      const { status } = await Location.requestForegroundPermissionsAsync();

      if (status !== 'granted') {
        Alert.alert(
          'Permiso requerido',
          'Activa el acceso a ubicación para centrar el mapa en tu posición actual.',
        );
        return;
      }

      const position = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.Balanced,
      });

      flyToCoordinates(position.coords.latitude, position.coords.longitude);
    } catch {
      Alert.alert(
        'Ubicación no disponible',
        'No pudimos obtener tu posición GPS. Intenta de nuevo o busca tu calle manualmente.',
      );
    } finally {
      setIsLocating(false);
    }
  };

  const handleSearch = async () => {
    const query = searchQuery.trim();
    if (!query || isSearching) return;

    setIsSearching(true);

    try {
      const result = await simulateForwardGeocoding(query);

      if (!result) {
        Alert.alert(
          'Sin resultados',
          'No encontramos esa ubicación. Prueba con "Zócalo", "Angelópolis" o "La Paz".',
        );
        return;
      }

      flyToCoordinates(result.lat, result.lng);
    } catch {
      Alert.alert('Error de búsqueda', 'Ocurrió un problema al buscar la ubicación.');
    } finally {
      setIsSearching(false);
    }
  };

  const handleContinue = () => {
    navigation.navigate('WizardCamera', {
      reportData: {
        coordenadas: currentCoords,
        direccion_legible: address,
      },
    });
  };

  const isBusy = isGeocoding || isLocating || isSearching;

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Paso 1: Ubicación</Text>
        <Text style={styles.headerSubtitle}>
          Busca tu calle, usa GPS o mueve el mapa para ubicar el bache
        </Text>
      </View>

      <View style={styles.mapContainer}>
        <MapView
          ref={mapRef}
          style={styles.map}
          initialRegion={INITIAL_REGION}
          onRegionChangeComplete={handleRegionChangeComplete}
          showsUserLocation
          showsMyLocationButton={false}
        />

        <View style={styles.searchBarContainer}>
          <TextInput
            style={styles.searchInput}
            value={searchQuery}
            onChangeText={setSearchQuery}
            placeholder="Busca tu colonia o calle..."
            placeholderTextColor={Theme.colors.textMuted}
            returnKeyType="search"
            onSubmitEditing={() => void handleSearch()}
            editable={!isSearching}
          />
          {isSearching ? (
            <ActivityIndicator
              style={styles.searchSpinner}
              size="small"
              color={Theme.colors.primary}
            />
          ) : null}
        </View>

        <View style={styles.centerPinContainer} pointerEvents="none">
          <View style={styles.pinBubble} />
          <View style={styles.pinSpike} />
        </View>

        <TouchableOpacity
          style={[styles.gpsButton, isLocating && styles.gpsButtonDisabled]}
          onPress={() => void handleGpsLocate()}
          disabled={isLocating}
          activeOpacity={0.85}
          accessibilityLabel="Usar mi ubicación GPS"
        >
          {isLocating ? (
            <ActivityIndicator size="small" color="#FFF" />
          ) : (
            <GpsCrosshairIcon />
          )}
        </TouchableOpacity>
      </View>

      <View style={styles.bottomPanel}>
        <Text style={styles.panelLabel}>Dirección detectada:</Text>

        <View style={styles.addressContainer}>
          {isGeocoding ? (
            <ActivityIndicator size="small" color={Theme.colors.primary} />
          ) : (
            <Text style={styles.addressText} numberOfLines={2}>
              {address}
            </Text>
          )}
        </View>

        <TouchableOpacity
          style={[styles.primaryButton, isBusy && styles.buttonDisabled]}
          onPress={handleContinue}
          disabled={isBusy}
          activeOpacity={0.8}
        >
          <Text style={styles.buttonText}>Confirmar Ubicación</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Theme.colors.background },
  header: {
    backgroundColor: Theme.colors.primary,
    paddingTop: 60,
    paddingBottom: 20,
    paddingHorizontal: 20,
  },
  headerTitle: { color: '#FFF', ...Theme.typography.header },
  headerSubtitle: { color: '#F4F4F4', ...Theme.typography.body, marginTop: 4 },
  mapContainer: { flex: 1, position: 'relative' },
  map: { ...StyleSheet.absoluteFillObject },
  searchBarContainer: {
    position: 'absolute',
    top: 12,
    left: 16,
    right: 16,
    zIndex: 10,
  },
  searchInput: {
    backgroundColor: '#FFF',
    borderRadius: 28,
    paddingHorizontal: 20,
    paddingVertical: Platform.OS === 'ios' ? 14 : 12,
    ...Theme.typography.body,
    color: Theme.colors.textMain,
    elevation: 6,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 6,
    paddingRight: 44,
  },
  searchSpinner: {
    position: 'absolute',
    right: 16,
    top: Platform.OS === 'ios' ? 16 : 14,
  },
  centerPinContainer: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    marginLeft: -15,
    marginTop: -40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pinBubble: {
    width: 30,
    height: 30,
    backgroundColor: Theme.colors.primary,
    borderRadius: 15,
    borderWidth: 3,
    borderColor: '#FFF',
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 3,
  },
  pinSpike: {
    width: 0,
    height: 0,
    backgroundColor: 'transparent',
    borderStyle: 'solid',
    borderLeftWidth: 6,
    borderRightWidth: 6,
    borderTopWidth: 12,
    borderLeftColor: 'transparent',
    borderRightColor: 'transparent',
    borderTopColor: Theme.colors.primary,
    marginTop: -2,
  },
  gpsButton: {
    position: 'absolute',
    right: 16,
    bottom: 24,
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: Theme.colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.25,
    shadowRadius: 6,
    zIndex: 10,
  },
  gpsButtonDisabled: { opacity: 0.75 },
  bottomPanel: {
    backgroundColor: Theme.colors.surface,
    padding: 24,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -3 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
  },
  panelLabel: { ...Theme.typography.caption, color: Theme.colors.textMuted, marginBottom: 8 },
  addressContainer: {
    minHeight: 48,
    justifyContent: 'center',
    backgroundColor: '#FFF',
    padding: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#E5E5E5',
    marginBottom: 20,
  },
  addressText: { ...Theme.typography.body, color: Theme.colors.textMain, fontWeight: '500' },
  primaryButton: {
    backgroundColor: Theme.colors.primary,
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  buttonDisabled: { backgroundColor: '#AFAFAF' },
  buttonText: { color: '#FFF', fontSize: 16, fontWeight: 'bold' },
});
