import React, { useMemo, useState } from 'react';
import { ScrollView, Text, StyleSheet, View } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';

import { ROOMS, DEVICES } from '../data/mock';
import Card from '../ui/components/Card';
import DeviceCard from '../ui/components/DeviceCard';
import SectionHeader from '../ui/components/SectionHeader';

export default function RoomDetailsScreen({ theme, navigation, route }) {
  const { roomId } = route.params;
  const room = useMemo(() => ROOMS.find(r => r.id === roomId), [roomId]);

  const [devices, setDevices] = useState(DEVICES);

  const roomDevices = useMemo(
    () => devices.filter(d => d.roomId === roomId),
    [devices, roomId]
  );

  const toggleDevice = (id) => setDevices(prev => prev.map(d => d.id === id ? { ...d, on: !d.on } : d));

  return (
    <ScrollView style={{ backgroundColor: theme.bg }} contentContainerStyle={{ padding: 16, paddingBottom: 28 }}>
      <Card theme={theme} style={{ padding: 14 }}>
        <View style={{ flexDirection:'row', alignItems:'center', gap: 10 }}>
          <View style={[styles.iconWrap, { borderColor: theme.border, backgroundColor: 'rgba(37,99,235,0.12)' }]}>
            <Icon name={room?.icon ?? 'home-outline'} size={18} color={theme.link} />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={[styles.title, { color: theme.text }]}>{room?.name ?? 'Room'}</Text>
            <Text style={[styles.sub, { color: theme.muted }]}>{roomDevices.length} devices</Text>
          </View>
        </View>
      </Card>

      <View style={{ marginTop: 12 }}>
        <SectionHeader theme={theme} title="Devices" />
        <View style={styles.grid}>
          {roomDevices.map((d) => (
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
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  iconWrap: { width: 42, height: 42, borderRadius: 16, borderWidth:1, alignItems:'center', justifyContent:'center' },
  title: { fontSize: 16, fontWeight:'900' },
  sub: { marginTop: 2, fontSize: 12, fontWeight:'600' },
  grid: { marginTop: 6, flexDirection:'row', flexWrap:'wrap', marginHorizontal: -6 },
  gridItem: { width: '50%', padding: 6 },
});
