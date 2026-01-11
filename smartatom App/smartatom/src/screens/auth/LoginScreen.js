import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, KeyboardAvoidingView, Platform } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/Ionicons';
import { useAuth } from '../../auth/AuthProvider';

export default function LoginScreen({ theme, navigation }) {
  const { login } = useAuth();
  const [email, setEmail] = useState('owner@smartatom.io');
  const [password, setPassword] = useState('123456');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  const onLogin = async () => {
    setError('');
    setBusy(true);
    try {
      await login({ email, password });
      // Auto navigates to AppStack because user state changes
    } catch (e) {
      setError('Login failed. Please try again.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={{ flex: 1, backgroundColor: theme.bg }}>
      <View style={{ padding: 16, paddingTop: 24 }}>
        <LinearGradient colors={theme.grad} style={styles.hero}>
          <View style={styles.brandRow}>
            <View style={styles.logo}>
              <Icon name="flash-outline" size={20} color="#fff" />
            </View>
            <Text style={styles.brand}>SmartAtom</Text>
          </View>
          <Text style={styles.title}>Control your home energy</Text>
          <Text style={styles.sub}>Login to manage devices, rooms, and energy insights.</Text>
        </LinearGradient>

        <View style={[styles.card, { backgroundColor: theme.card, borderColor: theme.border }]}>
          <Field theme={theme} label="Email" value={email} onChangeText={setEmail} icon="mail-outline" />
          <Field theme={theme} label="Password" value={password} onChangeText={setPassword} icon="lock-closed-outline" secure />

          {!!error && <Text style={[styles.error, { color: '#E11D48' }]}>{error}</Text>}

          <TouchableOpacity onPress={onLogin} activeOpacity={0.9} style={[styles.primaryBtn]}>
            <LinearGradient colors={theme.grad} style={styles.primaryBtnGrad}>
              <Text style={styles.primaryText}>{busy ? 'Signing in...' : 'Sign In'}</Text>
            </LinearGradient>
          </TouchableOpacity>

          <TouchableOpacity onPress={() => navigation.navigate('Forgot')} style={styles.linkBtn}>
            <Text style={[styles.link, { color: theme.link }]}>Forgot password?</Text>
          </TouchableOpacity>

          <View style={styles.footerRow}>
            <Text style={[styles.footerText, { color: theme.muted }]}>New here?</Text>
            <TouchableOpacity onPress={() => navigation.navigate('Register')}>
              <Text style={[styles.footerLink, { color: theme.link }]}>Create account</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </KeyboardAvoidingView>
  );
}

function Field({ theme, label, icon, secure, value, onChangeText }) {
  return (
    <View style={{ marginBottom: 12 }}>
      <Text style={[styles.label, { color: theme.muted }]}>{label}</Text>
      <View style={[styles.inputWrap, { borderColor: theme.border, backgroundColor: 'rgba(148,163,184,0.08)' }]}>
        <Icon name={icon} size={18} color={theme.muted} />
        <TextInput
          value={value}
          onChangeText={onChangeText}
          placeholder={label}
          placeholderTextColor={theme.muted}
          secureTextEntry={secure}
          style={[styles.input, { color: theme.text }]}
          autoCapitalize="none"
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  hero: { borderRadius: 26, padding: 16 },
  brandRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  logo: { width: 40, height: 40, borderRadius: 16, backgroundColor: 'rgba(255,255,255,0.18)', borderWidth: 1, borderColor: 'rgba(255,255,255,0.25)', alignItems: 'center', justifyContent: 'center' },
  brand: { color: '#fff', fontWeight: '900', fontSize: 14 },
  title: { marginTop: 10, color: '#fff', fontWeight: '900', fontSize: 20 },
  sub: { marginTop: 6, color: 'rgba(255,255,255,0.85)', fontWeight: '700', fontSize: 12, lineHeight: 18 },

  card: { marginTop: 12, borderWidth: 1, borderRadius: 22, padding: 14 },
  label: { fontSize: 12, fontWeight: '800', marginBottom: 8 },
  inputWrap: { flexDirection: 'row', alignItems: 'center', gap: 8, borderWidth: 1, borderRadius: 16, paddingHorizontal: 12, paddingVertical: 10 },
  input: { flex: 1, fontWeight: '800' },

  error: { marginTop: 4, fontWeight: '800', fontSize: 12 },
  primaryBtn: { marginTop: 10, borderRadius: 18, overflow: 'hidden' },
  primaryBtnGrad: { paddingVertical: 12, alignItems: 'center', borderRadius: 18 },
  primaryText: { color: '#fff', fontWeight: '900' },

  linkBtn: { marginTop: 10, alignItems: 'center' },
  link: { fontWeight: '900' },

  footerRow: { marginTop: 14, flexDirection: 'row', justifyContent: 'center', gap: 8 },
  footerText: { fontWeight: '700' },
  footerLink: { fontWeight: '900' },
});
