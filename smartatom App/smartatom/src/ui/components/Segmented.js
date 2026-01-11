import React from 'react';
import { View, TouchableOpacity, Text, StyleSheet } from 'react-native';

export default function Segmented({ theme, value, options, onChange }) {
  return (
    <View style={[styles.wrap, { borderColor: theme.border, backgroundColor: theme.card }]}>
      {options.map((opt) => {
        const active = opt === value;
        return (
          <TouchableOpacity
            key={opt}
            onPress={() => onChange(opt)}
            style={[styles.btn, active && styles.active(theme)]}
          >
            <Text style={[styles.txt, { color: active ? theme.link : theme.muted }]}>{opt}</Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { flexDirection:'row', borderWidth:1, borderRadius:16, padding:4, gap:6 },
  btn: { paddingHorizontal:12, paddingVertical:8, borderRadius:12 },
  txt: { fontWeight:'800', fontSize:12 },
  active: (theme) => ({
    backgroundColor: 'rgba(79,70,229,0.12)',
    borderWidth: 1,
    borderColor: 'rgba(79,70,229,0.22)',
  }),
});
