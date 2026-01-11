import React from 'react';
import { View, StyleSheet } from 'react-native';

export default function Card({ theme, style, children }) {
  return <View style={[styles.card(theme), style]}>{children}</View>;
}

const styles = StyleSheet.create({
  card: (theme) => ({
    backgroundColor: theme.card,
    borderColor: theme.border,
    borderWidth: 1,
    borderRadius: 22,
    padding: 14,
  }),
});
