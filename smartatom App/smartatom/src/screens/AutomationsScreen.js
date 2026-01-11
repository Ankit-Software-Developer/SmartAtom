import React, { useState } from 'react';
import { ScrollView, View, Text, StyleSheet, Switch, TouchableOpacity } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import { AUTOMATIONS } from '../data/mock';
import Card from '../ui/components/Card';
import Badge from '../ui/components/Badge';
import SectionHeader from '../ui/components/SectionHeader';

export default function AutomationsScreen({ theme }) {
  const [items, setItems] = useState(AUTOMATIONS);

  const toggle = (id) => setItems(prev => prev.map(x => x.id === id ? { ...x, enabled: !x.enabled } : x));

  return (
    <ScrollView style={{ backgroundColor: theme.bg }} contentContainerStyle={{ padding: 16, paddingBottom: 28 }}>
      <Card theme={theme}>
        <SectionHeader theme={theme} title="Automations" actionLabel="New" onPress={() => {}} />
        <Text style={[styles.p, { color: theme.muted }]}>Create schedules and scenes to automate your home.</Text>
      </Card>

      <View style={{ marginTop: 12, gap: 10 }}>
        {items.map((x) => (
          <Card key={x.id} theme={theme} style={{ padding: 14 }}>
            <View style={styles.row}>
              <View style={[styles.iconWrap, { borderColor: theme.border, backgroundColor: 'rgba(79,70,229,0.12)' }]}>
                <Icon name={x.icon} size={18} color={theme.link} />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={[styles.title, { color: theme.text }]}>{x.name}</Text>
                <Text style={[styles.sub, { color: theme.muted }]}>{x.desc}</Text>
                <View style={{ marginTop: 8, flexDirection:'row', gap: 8 }}>
                  <Badge theme={theme} tone="low">{x.when}</Badge>
                </View>
              </View>
              <Switch value={x.enabled} onValueChange={() => toggle(x.id)} />
            </View>
          </Card>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  p: { marginTop: 6, fontSize: 12, fontWeight: '600', lineHeight: 18 },
  row: { flexDirection:'row', alignItems:'flex-start', gap: 12 },
  iconWrap: { width: 42, height: 42, borderRadius: 16, borderWidth: 1, alignItems:'center', justifyContent:'center' },
  title: { fontSize: 14, fontWeight:'900' },
  sub: { marginTop: 2, fontSize: 12, fontWeight:'600' },
});
