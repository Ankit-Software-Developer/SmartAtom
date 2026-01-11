import React, { useMemo, useState } from 'react';
import { View, Text, ScrollView, StyleSheet, TextInput, TouchableOpacity } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';

import { DEVICES, ROOMS } from '../data/mock';
import Card from '../ui/components/Card';
import Segmented from '../ui/components/Segmented';
import DeviceCard from '../ui/components/DeviceCard';

export default function DevicesScreen({ theme, navigation }) {
  const [devices, setDevices] = useState(DEVICES);
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState('All'); // All | On | Offline

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return devices
      .filter(d => (filter === 'All' ? true : filter === 'On' ? d.on && d.online : !d.online))
      .filter(d => (q ? d.name.toLowerCase().includes(q) : true));
  }, [devices, query, filter]);

  const toggleDevice = (id) => setDevices(prev => prev.map(d => d.id === id ? { ...d, on: !d.on } : d));

  return (
    <ScrollView style={{ backgroundColor: theme.bg }} contentContainerStyle={{ padding: 16, paddingBottom: 28 }}>
      <Card theme={theme} style={{ padding: 14 }}>
        <Text style={[styles.h, { color: theme.text }]}>Devices</Text>
        <Text style={[styles.p, { color: theme.muted }]}>Search, control and monitor your devices.</Text>

        <View style={[styles.searchRow, { borderColor: theme.border, backgroundColor: theme.card }]}>
          <Icon name="search-outline" size={18} color={theme.muted} />
          <TextInput
            value={query}
            onChangeText={setQuery}
            placeholder="Search devices..."
            placeholderTextColor={theme.muted}
            style={[styles.input, { color: theme.text }]}
          />
          {!!query && (
            <TouchableOpacity onPress={() => setQuery('')}>
              <Icon name="close-circle" size={18} color={theme.muted} />
            </TouchableOpacity>
          )}
        </View>

        <View style={{ marginTop: 10 }}>
          <Segmented theme={theme} value={filter} options={['All','On','Offline']} onChange={setFilter} />
        </View>
      </Card>

      <View style={styles.grid}>
        {filtered.map((d) => (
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

      <Card theme={theme} style={{ marginTop: 12 }}>
        <Text style={[styles.h2, { color: theme.text }]}>Tip</Text>
        <Text style={[styles.tip, { color: theme.muted }]}>
          Put high-load devices (AC/Heater) on schedules to reduce peak consumption.
        </Text>
      </Card>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  h: { fontSize: 18, fontWeight: '900' },
  p: { marginTop: 4, fontSize: 12, fontWeight: '600' },
  searchRow: { marginTop: 12, borderWidth: 1, borderRadius: 16, paddingHorizontal: 12, paddingVertical: 10, flexDirection:'row', alignItems:'center', gap: 8 },
  input: { flex: 1, fontWeight: '700' },
  grid: { marginTop: 12, flexDirection: 'row', flexWrap: 'wrap', marginHorizontal: -6 },
  gridItem: { width: '50%', padding: 6 },
  h2: { fontSize: 14, fontWeight: '900' },
  tip: { marginTop: 6, fontSize: 12, fontWeight: '600', lineHeight: 18 },
});
