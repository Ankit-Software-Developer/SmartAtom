import React, { useMemo, useState } from 'react';
import { ScrollView, View, Text, StyleSheet } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';

import { ENERGY } from '../data/mock';
import Card from '../ui/components/Card';
import Badge from '../ui/components/Badge';
import SectionHeader from '../ui/components/SectionHeader';
import Segmented from '../ui/components/Segmented';

export default function EnergyScreen({ theme }) {
  const [range, setRange] = useState('Today');
  const max = Math.max(...ENERGY.bars.map(b => b.v), 1);

  return (
    <ScrollView style={{ backgroundColor: theme.bg }} contentContainerStyle={{ padding: 16, paddingBottom: 28 }}>
      <LinearGradient colors={theme.grad} style={styles.hero}>
        <Text style={styles.heroTitle}>Energy Insights</Text>
        <Text style={styles.heroSub}>Track consumption, cost and savings.</Text>
        <View style={{ flexDirection:'row', gap: 8, marginTop: 12, flexWrap:'wrap' }}>
          <Badge theme={theme} tone="low">{ENERGY.todayKwh} kWh today</Badge>
          <Badge theme={theme} tone="success">${ENERGY.costToday} cost</Badge>
          <Badge theme={theme}>Save {ENERGY.savingsMonthPct}% this month</Badge>
        </View>
      </LinearGradient>

      <Card theme={theme} style={{ marginTop: 12 }}>
        <View style={{ flexDirection:'row', justifyContent:'space-between', alignItems:'center' }}>
          <SectionHeader theme={theme} title="Usage Chart" />
          <Segmented theme={theme} value={range} options={['Today','Week','Month']} onChange={setRange} />
        </View>

        <View style={styles.chart}>
          {ENERGY.bars.map((b) => (
            <View key={b.t} style={styles.barCol}>
              <View style={[styles.bar, { height: Math.max(14, (b.v / max) * 140) }]} />
              <Text style={[styles.barLabel, { color: theme.muted }]}>{b.t}</Text>
            </View>
          ))}
        </View>

        <Text style={[styles.note, { color: theme.muted }]}>
          Tip: Reduce peak hours by scheduling heater/AC and using Away Mode.
        </Text>
      </Card>

      <Card theme={theme} style={{ marginTop: 12 }}>
        <SectionHeader theme={theme} title="Breakdown" />
        {ENERGY.breakdown.map((x) => (
          <View key={x.label} style={[styles.breakRow, { borderColor: theme.border }]}>
            <Text style={[styles.breakLabel, { color: theme.text }]}>{x.label}</Text>
            <View style={[styles.progressWrap, { backgroundColor: 'rgba(148,163,184,0.25)' }]}>
              <View style={[styles.progressFill, { width: `${x.pct}%` }]} />
            </View>
            <Text style={[styles.breakPct, { color: theme.muted }]}>{x.pct}%</Text>
          </View>
        ))}
      </Card>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  hero: { borderRadius: 26, padding: 16 },
  heroTitle: { color:'#fff', fontSize: 18, fontWeight:'900' },
  heroSub: { marginTop: 4, color:'rgba(255,255,255,0.85)', fontWeight:'700', fontSize: 12 },
  chart: { marginTop: 12, flexDirection:'row', alignItems:'flex-end', gap: 10 },
  barCol: { flex: 1, alignItems:'center', minWidth: 36 },
  bar: { width: '100%', borderRadius: 14, backgroundColor: 'rgba(79,70,229,0.9)' },
  barLabel: { marginTop: 8, fontSize: 11, fontWeight:'700' },
  note: { marginTop: 12, fontSize: 12, fontWeight:'600', lineHeight: 18 },

  breakRow: { marginTop: 12, paddingTop: 12, borderTopWidth: 1, flexDirection:'row', alignItems:'center', gap: 10 },
  breakLabel: { width: 72, fontWeight:'900', fontSize: 12 },
  progressWrap: { flex: 1, height: 10, borderRadius: 999, overflow:'hidden' },
  progressFill: { height: '100%', borderRadius: 999, backgroundColor: 'rgba(147,51,234,0.9)' },
  breakPct: { width: 40, textAlign:'right', fontWeight:'800', fontSize: 12 },
});
