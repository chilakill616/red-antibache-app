import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { Theme } from '../../../core/theme';
import { validateAdminCredentials } from '../../../core/auth/validateAdminCredentials';
import type { RootStackScreenProps } from '../../../navigation/types';

type Props = RootStackScreenProps<'AdminLogin'>;

export const LoginScreen = ({ navigation }: Props) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleLogin = () => {
    if (!validateAdminCredentials(email, password)) {
      Alert.alert('Error de Autenticación', 'No fue posible validar las credenciales ingresadas.');
      return;
    }

    setIsSubmitting(true);
    navigation.replace('AdminFlow');
    setIsSubmitting(false);
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <View style={styles.card}>
        <View style={styles.logoPlaceholder}>
          <Text style={styles.logoText}>RA</Text>
        </View>
        <Text style={styles.title}>Acceso Administrativo</Text>
        <Text style={styles.subtitle}>Ingresa tus credenciales institucionales</Text>

        <Text style={styles.label}>Usuario</Text>
        <TextInput
          style={styles.input}
          value={email}
          onChangeText={setEmail}
          placeholder=""
          keyboardType="email-address"
          autoCapitalize="none"
          autoCorrect={false}
          textContentType="username"
        />

        <Text style={styles.label}>Contraseña</Text>
        <TextInput
          style={styles.input}
          value={password}
          onChangeText={setPassword}
          placeholder=""
          secureTextEntry
          textContentType="password"
        />

        <TouchableOpacity
          style={[styles.loginButton, isSubmitting && styles.loginButtonDisabled]}
          onPress={handleLogin}
          disabled={isSubmitting}
          activeOpacity={0.85}
        >
          <Text style={styles.loginButtonText}>Ingresar</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
          activeOpacity={0.85}
        >
          <Text style={styles.backButtonText}>← Volver a selección de perfil</Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Theme.colors.background,
    justifyContent: 'center',
    padding: 24,
  },
  card: {
    backgroundColor: Theme.colors.surface,
    borderRadius: 16,
    padding: 24,
  },
  logoPlaceholder: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: Theme.colors.primary,
    alignSelf: 'center',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  logoText: { color: '#FFF', fontSize: 24, fontWeight: 'bold' },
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
    marginBottom: 24,
  },
  label: {
    ...Theme.typography.caption,
    color: Theme.colors.textMuted,
    marginBottom: 6,
  },
  input: {
    backgroundColor: '#FFF',
    borderWidth: 1,
    borderColor: '#E5E5E5',
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 12,
    marginBottom: 16,
    ...Theme.typography.body,
    color: Theme.colors.textMain,
  },
  loginButton: {
    backgroundColor: Theme.colors.primary,
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 8,
  },
  loginButtonDisabled: { opacity: 0.7 },
  loginButtonText: { color: '#FFF', fontSize: 16, fontWeight: 'bold' },
  backButton: { marginTop: 20, alignItems: 'center' },
  backButtonText: { ...Theme.typography.body, color: Theme.colors.primary },
});
