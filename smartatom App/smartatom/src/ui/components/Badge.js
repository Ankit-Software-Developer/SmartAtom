import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { BRAND } from '../theme';

export default function Badge({ theme, tone='neutral', children }) {
  let bg = 'rgba(148,163,184,0.18)', border='rgba(148,163,184,0.25)', color=theme.text;
  if (tone==='low') { bg='rgba(37,99,235,0.12)'; border='rgba(37,99,235,0.22)'; color=theme.link; }
  if (tone==='medium') { bg='rgba(217,119,6,0.12)'; border='rgba(217,119,6,0.22)'; color=BRAND.warn; }
  if (tone==='high') { bg='rgba(225,29,72,0.12)'; border='rgba(225,29,72,0.22)'; color=BRAND.danger; }
  if (tone==='success') { bg='rgba(22,163,74,0.12)'; border='rgba(22,163,74,0.22)'; color=BRAND.success; }

  return (
    <View style={[styles.badge, { backgroundColor:bg, borderColor:border }]}>
      <Text style={[styles.text, { color }]}>{children}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: { paddingHorizontal:10, paddingVertical:6, borderRadius:999, borderWidth:1, alignSelf:'flex-start' },
  text: { fontSize:12, fontWeight:'700' },
});
