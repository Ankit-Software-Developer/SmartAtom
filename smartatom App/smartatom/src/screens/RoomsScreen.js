import React from 'react';
import { ScrollView, StyleSheet } from 'react-native';
import { ROOMS } from '../data/mock';
import RoomCard from '../ui/components/RoomCard';

export default function RoomsScreen({ theme, navigation }) {
  return (
    <ScrollView style={{ backgroundColor: theme.bg }} contentContainerStyle={{ padding: 16, paddingBottom: 28 }}>
      {ROOMS.map((r) => (
        <RoomCard
          key={r.id}
          theme={theme}
          room={r}
          count={r.devices.length}
          onPress={() => navigation.navigate('RoomDetails', { roomId: r.id })}
        />
      ))}
    </ScrollView>
  );
}
