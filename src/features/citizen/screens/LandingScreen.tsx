import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Theme } from '../../../core/theme';
import type { CitizenStackScreenProps } from '../../../navigation/types';

type Props = CitizenStackScreenProps<'Landing'>;

export const LandingScreen = ({ navigation }: Props) => {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.logoPlaceholder}>
          <Text style={styles.logoText}>RA</Text>
        </View>
        <Text style={styles.title}>Red AntiBache</Text>
        <Text style={styles.subtitle}>
          Contribuye a mejorar tu ciudad, un reporte a la vez.
        </Text>
      </View>

      <TouchableOpacity
        style={styles.giantButton}
        onPress={() => navigation.navigate('WizardLocation')}
        activeOpacity={0.8}
      >
        <Text style={styles.buttonText}>Reportar un Bache Ahora</Text>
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
  header: { marginTop: 60, alignItems: 'center' },
  logoPlaceholder: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: Theme.colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  logoText: { color: '#FFF', fontSize: 24, fontWeight: 'bold' },
  title: { ...Theme.typography.header, color: Theme.colors.primary, marginBottom: 8 },
  subtitle: { ...Theme.typography.body, color: Theme.colors.textMuted, textAlign: 'center' },
  giantButton: {
    backgroundColor: Theme.colors.primary,
    paddingVertical: 24,
    borderRadius: 16,
    alignItems: 'center',
    marginBottom: 40,
    elevation: 4,
  },
  buttonText: { color: '#FFF', fontSize: 20, fontWeight: 'bold' },
});
