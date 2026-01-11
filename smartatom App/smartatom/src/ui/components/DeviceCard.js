import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Switch } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import Card from './Card';
import Badge from './Badge';
import { BRAND } from '../theme';

export default function DeviceCard({ theme, device, onPress, onToggle }) {
  const statusTone = !device.online ? 'high' : device.on ? 'success' : 'neutral';

  return (
    <TouchableOpacity activeOpacity={0.9} onPress={onPress}>
      <Card theme={theme} style={styles.card}>
        <View style={styles.top}>
          <View style={[styles.iconWrap, { backgroundColor: 'rgba(79,70,229,0.15)', borderColor: theme.border }]}>
            <Icon name={device.icon} size={22} color={theme.link} />
          </View>
          <Switch
            value={!!device.on}
            onValueChange={onToggle}
            disabled={!device.online}
            trackColor={{ false: 'rgba(148,163,184,0.35)', true: 'rgba(79,70,229,0.55)' }}
            thumbColor={device.on ? BRAND.purple : 'rgba(255,255,255,0.85)'}
          />
        </View>

        <Text numberOfLines={1} style={[styles.name, { color: theme.text }]}>{device.name}</Text>
        <Text numberOfLines={1} style={[styles.sub, { color: theme.muted }]}>
          {device.online ? (device.on ? `On • ${device.powerW}W` : 'Off') : 'Offline'}
        </Text>

        <View style={styles.bottom}>
          <Badge theme={theme} tone={statusTone}>
            {!device.online ? 'Offline' : device.on ? 'Running' : 'Idle'}
          </Badge>
          <Text style={[styles.kwh, { color: theme.muted }]}>{device.todayKwh} kWh today</Text>
        </View>
      </Card>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: { padding: 14 },
  top: { flexDirection:'row', alignItems:'center', justifyContent:'space-between' },
  iconWrap: { width:44, height:44, borderRadius:16, borderWidth:1, alignItems:'center', justifyContent:'center' },
  name: { marginTop:10, fontSize:14, fontWeight:'900' },
  sub: { marginTop:4, fontSize:12, fontWeight:'600' },
  bottom: { marginTop:10, flexDirection:'row', alignItems:'center', justifyContent:'space-between' },
  kwh: { fontSize:11, fontWeight:'700' },
});
