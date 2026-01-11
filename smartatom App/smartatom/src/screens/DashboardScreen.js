import React, { useMemo, useState } from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/Ionicons';
import { useTheme } from '../ui/ThemeProvider';

import { HOME, DEVICES, ROOMS, ALERTS, ENERGY } from '../data/mock';
import Card from '../ui/components/Card';
import Badge from '../ui/components/Badge';
import SectionHeader from '../ui/components/SectionHeader';
import DeviceCard from '../ui/components/DeviceCard';
import RoomCard from '../ui/components/RoomCard';

export default function DashboardScreen({ navigation }) {
  const { mode, toggleMode, theme } = useTheme();
  const [devices, setDevices] = useState(DEVICES);

  const stats = useMemo(() => {
    const online = devices.filter(d => d.online).length;
    const on = devices.filter(d => d.online && d.on).length;
    const todayKwh = ENERGY.todayKwh;
    return { online, on, todayKwh };
  }, [devices]);

  const toggleDevice = (id) => {
    setDevices(prev => prev.map(d => (d.id === id ? { ...d, on: !d.on } : d)));
  };

  return (
    <ScrollView style={{ backgroundColor: theme.bg }} contentContainerStyle={{ padding: 16, paddingBottom: 28 }}>
      {/* Hero */}
      <LinearGradient colors={theme.grad} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.hero}>
        {/* Top row: Title + Actions */}
        <View style={styles.heroTopRow}>
          <View style={{ flex: 1 }}>
            <Text style={styles.brand}>SmartAtom</Text>
            <Text style={styles.homeName}>{HOME.name}</Text>
            <Text style={styles.homeAddr}>{HOME.address}</Text>
          </View>

          <View style={{ flexDirection: 'row', gap: 10 }}>
            {/* Theme toggle - glass pill */}
            <TouchableOpacity activeOpacity={0.9} onPress={toggleMode} style={styles.themePill}>
              <View style={styles.themeIconWrap}>
                <Icon name={mode === 'dark' ? 'moon' : 'sunny'} size={16} color="#fff" />
              </View>
              <Text style={styles.themeText}>{mode === 'dark' ? 'Dark' : 'Light'}</Text>
            </TouchableOpacity>

            {/* Notifications */}
            <TouchableOpacity
              onPress={() => navigation.navigate('Notifications')}
              style={styles.heroIconBtn}
              activeOpacity={0.9}
            >
              <Icon name="notifications-outline" size={20} color="#fff" />
            </TouchableOpacity>
          </View>
        </View>

        {/* Stats */}
        <View style={styles.heroStats}>
          <View style={styles.heroPill}>
            <Icon name="wifi-outline" size={16} color="#fff" />
            <Text style={styles.heroPillText}>{stats.online} online</Text>
          </View>
          <View style={styles.heroPill}>
            <Icon name="power-outline" size={16} color="#fff" />
            <Text style={styles.heroPillText}>{stats.on} running</Text>
          </View>
          <View style={styles.heroPill}>
            <Icon name="flash-outline" size={16} color="#fff" />
            <Text style={styles.heroPillText}>{stats.todayKwh} kWh</Text>
          </View>
        </View>

        {/* Actions */}
        <View style={styles.heroActions}>
          <TouchableOpacity
            activeOpacity={0.9}
            onPress={() => navigation.navigate('Automations')}
            style={[styles.primaryBtn, { backgroundColor: 'rgba(255,255,255,0.18)', borderColor: 'rgba(255,255,255,0.28)' }]}
          >
            <Icon name="sparkles-outline" size={18} color="#fff" />
            <Text style={styles.primaryBtnText}>Automations</Text>
          </TouchableOpacity>

          <TouchableOpacity
            activeOpacity={0.9}
            onPress={() => setDevices(prev => prev.map(d => (d.online ? { ...d, on: false } : d)))}
            style={[styles.primaryBtn, { backgroundColor: 'rgba(0,0,0,0.18)', borderColor: 'rgba(255,255,255,0.22)' }]}
          >
            <Icon name="power" size={18} color="#fff" />
            <Text style={styles.primaryBtnText}>All Off</Text>
          </TouchableOpacity>
        </View>
      </LinearGradient>

      {/* Rooms */}
      <SectionHeader theme={theme} title="Rooms" actionLabel="See all" onPress={() => navigation.navigate('Rooms')} />
      <View style={{ gap: 10 }}>
        {ROOMS.slice(0, 3).map((r) => (
          <RoomCard
            key={r.id}
            theme={theme}
            room={r}
            count={r.devices.length}
            onPress={() => navigation.navigate('RoomDetails', { roomId: r.id })}
          />
        ))}
      </View>

      {/* Quick Devices */}
      <View style={{ marginTop: 14 }}>
        <SectionHeader theme={theme} title="Quick Controls" actionLabel="All devices" onPress={() => navigation.navigate('Devices')} />
        <View style={styles.grid}>
          {devices.slice(0, 4).map((d) => (
            <View key={d.id} style={styles.gridItem}>
              <DeviceCard
                theme={theme}
                device={d}
                onPress={() => navigation.navigate('DeviceDetails', { deviceId: d.id })}
                onToggle={() => toggleDevice(d.id)}
              />
            </View>
          ))}
        </View>
      </View>

      {/* Alerts */}
      <View style={{ marginTop: 14 }}>
        <Card theme={theme} style={{ padding: 14 }}>
          <SectionHeader theme={theme} title="Latest Alerts" actionLabel="Open" onPress={() => navigation.navigate('Notifications')} />
          {ALERTS.slice(0, 3).map((a) => (
            <View key={a.id} style={[styles.alertRow, { borderColor: theme.border }]}>
              <View style={styles.alertLeft}>
                <View
                  style={[
                    styles.alertDot,
                    { backgroundColor: a.severity === 'high' ? '#E11D48' : a.severity === 'medium' ? '#D97706' : '#2563EB' },
                  ]}
                />
                <View style={{ flex: 1 }}>
                  <Text style={[styles.alertTitle, { color: theme.text }]}>{a.title}</Text>
                  <Text style={[styles.alertSub, { color: theme.muted }]}>{a.detail}</Text>
                </View>
              </View>
              <Badge theme={theme} tone={a.severity === 'high' ? 'high' : a.severity === 'medium' ? 'medium' : 'low'}>
                {a.time}
              </Badge>
            </View>
          ))}
        </Card>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  hero: { borderRadius: 26, padding: 16, marginBottom: 16 },

  heroTopRow: { flexDirection: 'row', alignItems: 'flex-start' },

  brand: { color: '#fff', fontSize: 12, fontWeight: '900', opacity: 0.95 },
  homeName: { color: '#fff', fontSize: 20, fontWeight: '900', marginTop: 6 },
  homeAddr: { color: 'rgba(255,255,255,0.85)', fontSize: 12, fontWeight: '700', marginTop: 4 },

  // new toggle
  themePill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 10,
    paddingVertical: 8,
    borderRadius: 999,
    backgroundColor: 'rgba(255,255,255,0.16)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.26)',
  },
  themeIconWrap: {
    width: 28,
    height: 28,
    borderRadius: 999,
    backgroundColor: 'rgba(0,0,0,0.14)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.20)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  themeText: { color: '#fff', fontWeight: '900', fontSize: 12 },

  heroIconBtn: {
    width: 42,
    height: 42,
    borderRadius: 16,
    backgroundColor: 'rgba(255,255,255,0.16)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.25)',
    alignItems: 'center',
    justifyContent: 'center',
  },

  heroStats: { flexDirection: 'row', gap: 10, marginTop: 12, flexWrap: 'wrap' },
  heroPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 10,
    paddingVertical: 8,
    borderRadius: 999,
    backgroundColor: 'rgba(255,255,255,0.14)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.22)',
  },
  heroPillText: { color: '#fff', fontWeight: '900', fontSize: 12 },

  heroActions: { flexDirection: 'row', gap: 10, marginTop: 12 },
  primaryBtn: { flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, paddingVertical: 12, borderRadius: 18, borderWidth: 1 },
  primaryBtnText: { color: '#fff', fontWeight: '900' },

  grid: { flexDirection: 'row', flexWrap: 'wrap', marginHorizontal: -6 },
  gridItem: { width: '50%', padding: 6 },

  alertRow: { paddingTop: 12, marginTop: 12, borderTopWidth: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 10 },
  alertLeft: { flexDirection: 'row', alignItems: 'flex-start', gap: 10, flex: 1 },
  alertDot: { width: 10, height: 10, borderRadius: 999, marginTop: 4 },
  alertTitle: { fontWeight: '900', fontSize: 13 },
  alertSub: { marginTop: 2, fontWeight: '600', fontSize: 12 },
});
