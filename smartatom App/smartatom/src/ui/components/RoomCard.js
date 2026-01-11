import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import Card from './Card';

export default function RoomCard({ theme, room, count, onPress }) {
  return (
    <TouchableOpacity activeOpacity={0.9} onPress={onPress}>
      <Card theme={theme} style={styles.card}>
        <View style={styles.row}>
          <View style={[styles.iconWrap, { borderColor: theme.border, backgroundColor: 'rgba(37,99,235,0.12)' }]}>
            <Icon name={room.icon} size={20} color={theme.link} />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={[styles.name, { color: theme.text }]}>{room.name}</Text>
            <Text style={[styles.sub, { color: theme.muted }]}>{count} devices</Text>
          </View>
          <Icon name="chevron-forward" size={18} color={theme.muted} />
        </View>
      </Card>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: { padding: 14 },
  row: { flexDirection:'row', alignItems:'center', gap:12 },
  iconWrap: { width:42, height:42, borderRadius:16, borderWidth:1, alignItems:'center', justifyContent:'center' },
  name: { fontSize:14, fontWeight:'900' },
  sub: { marginTop:2, fontSize:12, fontWeight:'600' },
});
