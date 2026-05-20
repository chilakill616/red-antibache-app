import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Theme } from '../../../core/theme';
import type { RootStackScreenProps } from '../../../navigation/types';

type Props = RootStackScreenProps<'RoleSelection'>;

export const RoleSelectionScreen = ({ navigation }: Props) => {
  return (
    <View style={styles.container}>
      <View style={styles.logoPlaceholder}>
        <Text style={styles.logoText}>RA</Text>
      </View>
      <Text style={styles.title}>Red AntiBache</Text>
      <Text style={styles.subtitle}>Selecciona tu perfil para continuar (demo)</Text>

      <TouchableOpacity
        style={styles.roleButton}
        onPress={() => navigation.navigate('CitizenFlow')}
        activeOpacity={0.85}
      >
        <Text style={styles.roleTitle}>Ciudadano</Text>
        <Text style={styles.roleDesc}>Reportar baches en tu colonia</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.roleButton, styles.adminButton]}
        onPress={() => navigation.navigate('AdminLogin')}
        activeOpacity={0.85}
      >
        <Text style={styles.roleTitle}>Administrador</Text>
        <Text style={styles.roleDesc}>Gestionar y dar seguimiento a reportes</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Theme.colors.background,
    padding: 24,
    justifyContent: 'center',
  },
  logoPlaceholder: {
    width: 88,
    height: 88,
    borderRadius: 44,
    backgroundColor: Theme.colors.primary,
    alignSelf: 'center',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },
  logoText: { color: '#FFF', fontSize: 28, fontWeight: 'bold' },
  title: {
    ...Theme.typography.header,
    color: Theme.colors.primary,
    textAlign: 'center',
    marginBottom: 8,
  },
  subtitle: {
    ...Theme.typography.body,
    color: Theme.colors.textMuted,
    textAlign: 'center',
    marginBottom: 32,
  },
  roleButton: {
    backgroundColor: Theme.colors.surface,
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    borderWidth: 2,
    borderColor: Theme.colors.primary,
  },
  adminButton: {
    borderColor: Theme.colors.status.inspeccion,
  },
  roleTitle: {
    ...Theme.typography.header,
    fontSize: 20,
    color: Theme.colors.textMain,
    marginBottom: 4,
  },
  roleDesc: { ...Theme.typography.body, color: Theme.colors.textMuted },
});
