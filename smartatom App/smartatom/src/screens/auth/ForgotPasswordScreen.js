import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/Ionicons';
import { useAuth } from '../../auth/AuthProvider';

export default function ForgotPasswordScreen({ theme, navigation }) {
  const { forgotPassword } = useAuth();
  const [email, setEmail] = useState('owner@smartatom.io');
  const [sent, setSent] = useState(false);

  const onSend = async () => {
    await forgotPassword({ email });
    setSent(true);
  };

  return (
    <View style={{ flex: 1, backgroundColor: theme.bg, padding: 16, paddingTop: 24 }}>
      <LinearGradient colors={theme.grad} style={styles.hero}>
        <Text style={styles.title}>Reset password</Text>
        <Text style={styles.sub}>We’ll send a reset link / OTP to your email.</Text>
      </LinearGradient>

      <View style={[styles.card, { backgroundColor: theme.card, borderColor: theme.border }]}>
        <Text style={[styles.label, { color: theme.muted }]}>Email</Text>
        <View style={[styles.inputWrap, { borderColor: theme.border, backgroundColor: 'rgba(148,163,184,0.08)' }]}>
          <Icon name="mail-outline" size={18} color={theme.muted} />
          <TextInput
            value={email}
            onChangeText={setEmail}
            placeholder="Email"
            placeholderTextColor={theme.muted}
            style={[styles.input, { color: theme.text }]}
            autoCapitalize="none"
          />
        </View>

        <TouchableOpacity onPress={onSend} activeOpacity={0.9} style={styles.primaryBtn}>
          <LinearGradient colors={theme.grad} style={styles.primaryBtnGrad}>
            <Text style={styles.primaryText}>{sent ? 'Sent ✔' : 'Send reset link'}</Text>
          </LinearGradient>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => navigation.navigate('Login')} style={{ marginTop: 12, alignItems: 'center' }}>
          <Text style={[styles.link, { color: theme.link }]}>Back to login</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  hero: { borderRadius: 26, padding: 16 },
  title: { color: '#fff', fontWeight: '900', fontSize: 18 },
  sub: { marginTop: 6, color: 'rgba(255,255,255,0.85)', fontWeight: '700', fontSize: 12, lineHeight: 18 },

  card: { marginTop: 12, borderWidth: 1, borderRadius: 22, padding: 14 },
  label: { fontSize: 12, fontWeight: '800', marginBottom: 8 },
  inputWrap: { flexDirection: 'row', alignItems: 'center', gap: 8, borderWidth: 1, borderRadius: 16, paddingHorizontal: 12, paddingVertical: 10 },
  input: { flex: 1, fontWeight: '800' },

  primaryBtn: { marginTop: 12, borderRadius: 18, overflow: 'hidden' },
  primaryBtnGrad: { paddingVertical: 12, alignItems: 'center', borderRadius: 18 },
  primaryText: { color: '#fff', fontWeight: '900' },
  link: { fontWeight: '900' },
});
