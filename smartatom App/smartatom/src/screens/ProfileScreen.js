import React, { useState } from 'react';
import { ScrollView, View, Text, StyleSheet, Switch, TouchableOpacity, Alert } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/Ionicons';

import { HOME } from '../data/mock';
import Card from '../ui/components/Card';
import Badge from '../ui/components/Badge';
import SectionHeader from '../ui/components/SectionHeader';
import { useAuth } from '../auth/AuthProvider';
import { useTheme } from '../ui/ThemeProvider';

function RowItem({ theme, icon, title, subtitle, right, onPress, danger }) {
  return (
    <TouchableOpacity
      activeOpacity={onPress ? 0.85 : 1}
      onPress={onPress}
      disabled={!onPress}
      style={[
        styles.rowItem,
        { borderColor: theme.border, backgroundColor: theme.card },
        danger && { borderColor: 'rgba(225,29,72,0.25)' },
      ]}
    >
      <View style={[styles.rowIcon, { borderColor: theme.border, backgroundColor: 'rgba(79,70,229,0.12)' }]}>
        <Icon name={icon} size={18} color={danger ? '#E11D48' : theme.link} />
      </View>

      <View style={{ flex: 1 }}>
        <Text style={[styles.rowTitle, { color: danger ? '#E11D48' : theme.text }]}>{title}</Text>
        {!!subtitle && <Text style={[styles.rowSub, { color: theme.muted }]}>{subtitle}</Text>}
      </View>

      {right ?? <Icon name="chevron-forward" size={18} color={theme.muted} />}
    </TouchableOpacity>
  );
}

export default function ProfileScreen({ theme }) {
  const { logout, user } = useAuth();
  const { mode, toggleMode } = useTheme();

  const [localNotif, setLocalNotif] = useState(true);

  const handleLogout = () => {
    Alert.alert('Logout', 'Do you want to logout?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Logout',
        style: 'destructive',
        onPress: async () => {
          await logout(); // clears AsyncStorage auth session
        },
      },
    ]);
  };

  return (
    <ScrollView style={{ backgroundColor: theme.bg }} contentContainerStyle={{ padding: 16, paddingBottom: 28 }}>
      {/* HERO */}
      <LinearGradient colors={theme.grad} style={styles.hero}>
        <View style={styles.heroRow}>
          <View style={styles.avatar}>
            <Icon name="person-outline" size={22} color="#fff" />
          </View>

          <View style={{ flex: 1 }}>
            <Text style={styles.name}>{user?.name ?? 'Home Owner'}</Text>
            <Text style={styles.email}>{user?.email ?? 'owner@smartatom.io'}</Text>
          </View>

          <View style={styles.modeChip}>
            <Icon name={mode === 'dark' ? 'moon' : 'sunny'} size={14} color="#fff" />
            <Text style={styles.modeChipText}>{mode === 'dark' ? 'Dark' : 'Light'}</Text>
          </View>
        </View>

        <View style={{ flexDirection: 'row', gap: 8, marginTop: 12, flexWrap: 'wrap' }}>
          <Badge theme={theme} tone="low">{HOME.name}</Badge>
          <Badge theme={theme}>{HOME.address}</Badge>
        </View>
      </LinearGradient>

      {/* PREFERENCES */}
      <Card theme={theme} style={{ marginTop: 12, padding: 14 }}>
        <SectionHeader theme={theme} title="Preferences" />

        <RowItem
          theme={theme}
          icon="moon-outline"
          title="Dark Mode"
          subtitle="Switch app appearance"
          right={
            <Switch
              value={mode === 'dark'}
              onValueChange={toggleMode}
              trackColor={{ false: 'rgba(148,163,184,0.35)', true: 'rgba(79,70,229,0.55)' }}
              thumbColor={mode === 'dark' ? 'rgba(255,255,255,0.95)' : 'rgba(255,255,255,0.95)'}
            />
          }
        />

        <RowItem
          theme={theme}
          icon="notifications-outline"
          title="Notifications"
          subtitle="Energy & device alerts"
          right={<Switch value={localNotif} onValueChange={setLocalNotif} />}
        />

        <RowItem
          theme={theme}
          icon="refresh-outline"
          title="Auto-Updates"
          subtitle="Keep device states synced"
          right={<Badge theme={theme} tone="success">Enabled</Badge>}
        />
      </Card>

      {/* ACCOUNT */}
      <Card theme={theme} style={{ marginTop: 12, padding: 14 }}>
        <SectionHeader theme={theme} title="Account" />

        <RowItem
          theme={theme}
          icon="shield-checkmark-outline"
          title="Security"
          subtitle="PIN / Biometrics (coming soon)"
          onPress={() => {}}
        />

        <RowItem
          theme={theme}
          icon="help-circle-outline"
          title="Support"
          subtitle="Contact & troubleshooting"
          onPress={() => {}}
        />

        <RowItem
          theme={theme}
          icon="log-out-outline"
          title="Logout"
          subtitle="Sign out of this device"
          danger
          onPress={handleLogout}
          right={<Icon name="exit-outline" size={18} color="#E11D48" />}
        />
      </Card>

      {/* SUPPORT NOTE */}
      <Card theme={theme} style={{ marginTop: 12, padding: 14 }}>
        <SectionHeader theme={theme} title="Helpful tip" />
        <Text style={[styles.support, { color: theme.muted }]}>
          If any device stays offline for long, check Wi-Fi/Gateway power and restart the hub.
        </Text>
      </Card>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  hero: { borderRadius: 26, padding: 16 },
  heroRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  avatar: {
    width: 46,
    height: 46,
    borderRadius: 18,
    backgroundColor: 'rgba(255,255,255,0.18)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.22)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  name: { color: '#fff', fontSize: 16, fontWeight: '900' },
  email: { marginTop: 2, color: 'rgba(255,255,255,0.85)', fontSize: 12, fontWeight: '700' },

  modeChip: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 999,
    backgroundColor: 'rgba(255,255,255,0.16)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.22)',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  modeChipText: { color: '#fff', fontWeight: '900', fontSize: 12 },

  rowItem: {
    borderWidth: 1,
    borderRadius: 18,
    padding: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginTop: 10,
  },
  rowIcon: { width: 40, height: 40, borderRadius: 16, borderWidth: 1, alignItems: 'center', justifyContent: 'center' },
  rowTitle: { fontSize: 13, fontWeight: '900' },
  rowSub: { marginTop: 2, fontSize: 12, fontWeight: '600' },

  support: { marginTop: 8, fontSize: 12, fontWeight: '600', lineHeight: 18 },
});
