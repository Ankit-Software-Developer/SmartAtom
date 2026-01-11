import React, { useMemo, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Switch, TouchableOpacity } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import LinearGradient from 'react-native-linear-gradient';

import { DEVICES, ROOMS } from '../data/mock';
import Card from '../ui/components/Card';
import Badge from '../ui/components/Badge';
import Segmented from '../ui/components/Segmented';
import { BRAND } from '../ui/theme';

export default function DeviceDetailsScreen({ theme, route, navigation }) {
  const { deviceId } = route.params;
  const base = useMemo(() => DEVICES.find(d => d.id === deviceId), [deviceId]);
  const [device, setDevice] = useState(base);
  const room = useMemo(() => ROOMS.find(r => r.id === device.roomId), [device.roomId]);

  const canControl = device.online;

  const toggle = () => setDevice(prev => ({ ...prev, on: !prev.on }));
  const setMode = (m) => setDevice(prev => ({ ...prev, mode: m }));
  const adjustTemp = (delta) => setDevice(prev => ({ ...prev, temp: Math.max(16, Math.min(30, (prev.temp ?? 24) + delta)) }));

  return (
    <ScrollView style={{ backgroundColor: theme.bg }} contentContainerStyle={{ padding: 16, paddingBottom: 28 }}>
      <LinearGradient colors={theme.grad} style={styles.hero}>
        <View style={styles.heroRow}>
          <View style={styles.heroIcon}>
            <Icon name={device.icon} size={24} color="#fff" />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.heroTitle}>{device.name}</Text>
            <Text style={styles.heroSub}>{room?.name} • {device.online ? 'Online' : 'Offline'}</Text>
          </View>
          <Switch
            value={!!device.on}
            onValueChange={toggle}
            disabled={!canControl}
            trackColor={{ false: 'rgba(255,255,255,0.25)', true: 'rgba(255,255,255,0.45)' }}
            thumbColor={device.on ? '#fff' : 'rgba(255,255,255,0.9)'}
          />
        </View>

        <View style={{ flexDirection:'row', gap: 8, marginTop: 12, flexWrap:'wrap' }}>
          <Badge theme={theme} tone={device.online ? 'success' : 'high'}>{device.online ? 'Connected' : 'Offline'}</Badge>
          <Badge theme={theme} tone="low">{device.todayKwh} kWh today</Badge>
          <Badge theme={theme}>Live: {device.powerW}W</Badge>
        </View>
      </LinearGradient>

      {/* Controls */}
      <Card theme={theme} style={{ padding: 14 }}>
        <Text style={[styles.h, { color: theme.text }]}>Controls</Text>
        <Text style={[styles.p, { color: theme.muted }]}>Quick actions for your device.</Text>

        <View style={styles.actions}>
          <Action theme={theme} icon="timer-outline" title="Timer" sub="Auto off in 30m" disabled={!canControl} />
          <Action theme={theme} icon="calendar-outline" title="Schedule" sub="Add routine" onPress={() => navigation.navigate('Automations')} />
          <Action theme={theme} icon="speedometer-outline" title="Usage" sub="View energy" onPress={() => navigation.navigate('Energy')} />
        </View>
      </Card>

      {/* AC controls example */}
      {device.type === 'ac' && (
        <Card theme={theme} style={{ marginTop: 12, padding: 14 }}>
          <Text style={[styles.h, { color: theme.text }]}>Mode & Temperature</Text>
          <Text style={[styles.p, { color: theme.muted }]}>Customize comfort settings.</Text>

          <View style={{ marginTop: 10 }}>
            <Segmented theme={theme} value={device.mode ?? 'Cool'} options={['Cool','Dry','Fan']} onChange={setMode} />
          </View>

          <View style={styles.tempRow}>
            <TouchableOpacity disabled={!canControl} onPress={() => adjustTemp(-1)} style={[styles.tempBtn, { borderColor: theme.border }]}>
              <Icon name="remove" size={18} color={theme.text} />
            </TouchableOpacity>

            <View style={{ alignItems:'center' }}>
              <Text style={[styles.temp, { color: theme.text }]}>{device.temp ?? 24}°C</Text>
              <Text style={[styles.p, { color: theme.muted }]}>Target</Text>
            </View>

            <TouchableOpacity disabled={!canControl} onPress={() => adjustTemp(1)} style={[styles.tempBtn, { borderColor: theme.border }]}>
              <Icon name="add" size={18} color={theme.text} />
            </TouchableOpacity>
          </View>
        </Card>
      )}

      {/* Device info */}
      <Card theme={theme} style={{ marginTop: 12, padding: 14 }}>
        <Text style={[styles.h, { color: theme.text }]}>Device Info</Text>
        <InfoRow theme={theme} label="Room" value={room?.name ?? '-'} icon="home-outline" />
        <InfoRow theme={theme} label="Status" value={device.online ? 'Online' : 'Offline'} icon="wifi-outline" />
        <InfoRow theme={theme} label="Power" value={`${device.powerW} W`} icon="flash-outline" />
        <InfoRow theme={theme} label="Today usage" value={`${device.todayKwh} kWh`} icon="analytics-outline" />
      </Card>
    </ScrollView>
  );
}

function Action({ theme, icon, title, sub, onPress, disabled }) {
  return (
    <TouchableOpacity
      activeOpacity={0.9}
      onPress={onPress}
      disabled={disabled}
      style={[styles.action, { borderColor: theme.border, opacity: disabled ? 0.5 : 1 }]}
    >
      <View style={[styles.actionIcon, { backgroundColor: 'rgba(79,70,229,0.12)', borderColor: theme.border }]}>
        <Icon name={icon} size={18} color={theme.link} />
      </View>
      <View style={{ flex: 1 }}>
        <Text style={[styles.actionTitle, { color: theme.text }]}>{title}</Text>
        <Text style={[styles.actionSub, { color: theme.muted }]}>{sub}</Text>
      </View>
      <Icon name="chevron-forward" size={18} color={theme.muted} />
    </TouchableOpacity>
  );
}

function InfoRow({ theme, label, value, icon }) {
  return (
    <View style={[styles.infoRow, { borderColor: theme.border }]}>
      <View style={[styles.infoIcon, { backgroundColor: 'rgba(37,99,235,0.10)', borderColor: theme.border }]}>
        <Icon name={icon} size={16} color={theme.link} />
      </View>
      <Text style={[styles.infoLabel, { color: theme.muted }]}>{label}</Text>
      <Text style={[styles.infoValue, { color: theme.text }]}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  hero: { borderRadius: 26, padding: 16 },
  heroRow: { flexDirection:'row', alignItems:'center', gap: 12 },
  heroIcon: { width: 46, height: 46, borderRadius: 18, backgroundColor: 'rgba(255,255,255,0.16)', borderWidth: 1, borderColor: 'rgba(255,255,255,0.22)', alignItems:'center', justifyContent:'center' },
  heroTitle: { color:'#fff', fontSize: 18, fontWeight:'900' },
  heroSub: { color:'rgba(255,255,255,0.85)', fontSize: 12, fontWeight:'700', marginTop: 2 },
  h: { fontSize: 16, fontWeight:'900' },
  p: { marginTop: 4, fontSize: 12, fontWeight:'600' },

  actions: { marginTop: 12, gap: 10 },
  action: { borderWidth:1, borderRadius: 18, padding: 12, flexDirection:'row', alignItems:'center', gap: 10 },
  actionIcon: { width: 40, height: 40, borderRadius: 16, borderWidth:1, alignItems:'center', justifyContent:'center' },
  actionTitle: { fontSize: 13, fontWeight:'900' },
  actionSub: { marginTop:2, fontSize: 12, fontWeight:'600' },

  tempRow: { marginTop: 14, flexDirection:'row', alignItems:'center', justifyContent:'space-between' },
  tempBtn: { width: 44, height: 44, borderRadius: 16, borderWidth:1, alignItems:'center', justifyContent:'center' },
  temp: { fontSize: 28, fontWeight:'900' },

  infoRow: { marginTop: 12, paddingTop: 12, borderTopWidth: 1, flexDirection:'row', alignItems:'center', gap: 10 },
  infoIcon: { width: 34, height: 34, borderRadius: 14, borderWidth:1, alignItems:'center', justifyContent:'center' },
  infoLabel: { flex: 1, fontSize: 12, fontWeight:'700' },
  infoValue: { fontSize: 12, fontWeight:'900' },
});
