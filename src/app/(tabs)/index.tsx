import { useState, useEffect } from 'react';
import { FlatList, StyleSheet, TouchableOpacity, ActivityIndicator, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Spacing } from '@/constants/theme';

const statusColors: Record<string, { bg: string; text: string; bar: string; label: string }> = {
  normal: { bg: '#EAF3DE', text: '#3B6D11', bar: '#639922', label: 'Норма' },
  issues: { bg: '#FAEEDA', text: '#854F0B', bar: '#BA7517', label: 'Замечания' },
  critical: { bg: '#FCEBEB', text: '#791F1F', bar: '#A32D2D', label: 'Критично' },
};

type ObjectItem = {
  id: number;
  name: string;
  progress: number;
  status: string;
  open_issues_count: number;
};

const API_URL = 'http://192.168.0.100:8000/objects';

export default function HomeScreen() {
  const [objects, setObjects] = useState<ObjectItem[]>([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    fetch(API_URL)
      .then((res) => res.json())
      .then((data) => {
        setObjects(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  const renderCard = ({ item }: { item: ObjectItem }) => {
    const style = statusColors[item.status] || statusColors.normal;
    return (
     <TouchableOpacity
  style={styles.card}
  onPress={() => {
    console.log('Clicked object id:', item.id);
    router.push(`/object/${item.id}`);
  }}
>
        <View style={styles.cardHeader}>
  <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
    <ThemedText type="defaultSemiBold">{item.name}</ThemedText>
    {item.open_issues_count > 0 && (
      <View style={styles.countBadge}>
        <ThemedText style={styles.countBadgeText}>{item.open_issues_count}</ThemedText>
      </View>
    )}
  </View>
  <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
    <View style={[styles.badge, { backgroundColor: style.bg }]}>
      <ThemedText style={[styles.badgeText, { color: style.text }]}>{style.label}</ThemedText>
    </View>
    <ThemedText style={{ opacity: 0.4, fontSize: 16 }}>›</ThemedText>
  </View>
</View>
        <View style={styles.progressTrack}>
          <View style={[styles.progressFill, { width: `${item.progress}%`, backgroundColor: style.bar }]} />
        </View>
        <ThemedText type="small">Готовность: {item.progress}%</ThemedText>
      </TouchableOpacity>
    );
  };

  return (
    <ThemedView style={styles.container}>
      <SafeAreaView style={styles.safeArea}>
        <ThemedText type="title" style={styles.header}>
          ES Client
        </ThemedText>

        {loading ? (
          <ActivityIndicator size="large" style={{ marginTop: Spacing.four }} />
        ) : (
          <FlatList
            data={objects}
            keyExtractor={(item) => item.id.toString()}
            renderItem={renderCard}
            contentContainerStyle={{ gap: Spacing.three, paddingBottom: Spacing.four }}
            style={{ width: '100%' }}
          />
        )}
      </SafeAreaView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  safeArea: { flex: 1, paddingHorizontal: Spacing.four, alignItems: 'center' },
  header: { alignSelf: 'flex-start', marginBottom: Spacing.three },
  card: {
    borderWidth: 0.5,
    borderColor: '#ddd',
    borderRadius: 12,
    padding: 14,
    width: '100%',
  },
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 },
  badge: { paddingHorizontal: 8, paddingVertical: 3, borderRadius: 20 },
  badgeText: { fontSize: 11 },
  progressTrack: { height: 6, backgroundColor: '#f0f0f0', borderRadius: 4, overflow: 'hidden', marginBottom: 6 },
  progressFill: { height: '100%' },
  countBadge: {
    backgroundColor: '#A32D2D',
    borderRadius: 10,
    minWidth: 18,
    height: 18,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 4,
  },
  countBadgeText: {
    color: '#fff',
    fontSize: 11,
    fontWeight: '600',
  },
});