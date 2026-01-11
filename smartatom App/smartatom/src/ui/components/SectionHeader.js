import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

export default function SectionHeader({ theme, title, actionLabel, onPress }) {
  return (
    <View style={styles.row}>
      <Text style={[styles.title, { color: theme.text }]}>{title}</Text>
      {!!actionLabel && (
        <TouchableOpacity onPress={onPress}>
          <Text style={[styles.action, { color: theme.link }]}>{actionLabel}</Text>
        </TouchableOpacity>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection:'row', alignItems:'center', justifyContent:'space-between', marginBottom:10 },
  title: { fontSize:16, fontWeight:'900' },
  action: { fontSize:13, fontWeight:'800' },
});
