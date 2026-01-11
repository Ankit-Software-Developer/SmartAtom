import React from 'react';
import { ScrollView, View, Text, StyleSheet } from 'react-native';
import { ALERTS } from '../data/mock';
import Card from '../ui/components/Card';
import Badge from '../ui/components/Badge';
import SectionHeader from '../ui/components/SectionHeader';

export default function NotificationsScreen({ theme }) {
  return (
    <ScrollView style={{ backgroundColor: theme.bg }} contentContainerStyle={{ padding: 16, paddingBottom: 28 }}>
      <Card theme={theme}>
        <SectionHeader theme={theme} title="Notifications" />
        <Text style={[styles.p, { color: theme.muted }]}>Security, device and energy updates.</Text>
      </Card>

      <View style={{ marginTop: 12, gap: 10 }}>
        {ALERTS.map((a) => (
          <Card key={a.id} theme={theme} style={{ padding: 14 }}>
            <View style={styles.row}>
              <View style={[styles.dot, { backgroundColor: a.severity === 'high' ? '#E11D48' : a.severity === 'medium' ? '#D97706' : '#2563EB' }]} />
              <View style={{ flex: 1 }}>
                <Text style={[styles.title, { color: theme.text }]}>{a.title}</Text>
                <Text style={[styles.sub, { color: theme.muted }]}>{a.detail}</Text>
              </View>
              <Badge theme={theme} tone={a.severity === 'high' ? 'high' : a.severity === 'medium' ? 'medium' : 'low'}>
                {a.time}
              </Badge>
            </View>
          </Card>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  p: { marginTop: 6, fontSize: 12, fontWeight:'600', lineHeight: 18 },
  row: { flexDirection:'row', alignItems:'flex-start', gap: 10 },
  dot: { width: 10, height: 10, borderRadius: 999, marginTop: 4 },
  title: { fontSize: 13, fontWeight:'900' },
  sub: { marginTop: 2, fontSize: 12, fontWeight:'600' },
});
