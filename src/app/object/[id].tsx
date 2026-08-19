import { useState, useEffect } from 'react';
import { StyleSheet, View, ActivityIndicator, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useLocalSearchParams, useRouter } from 'expo-router';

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
};

const API_BASE = 'http://192.168.0.100:8000';

export default function ObjectDetailScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const [object, setObject] = useState<ObjectItem | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`${API_BASE}/objects`)
      .then((res) => res.json())
      .then((data: ObjectItem[]) => {
        const found = data.find((o) => o.id.toString() === id);
        setObject(found ?? null);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, [id]);

  if (loading) {
    return (
      <ThemedView style={styles.container}>
        <ActivityIndicator size="large" style={{ marginTop: 60 }} />
      </ThemedView>
    );
  }

  if (!object) {
    return (
      <ThemedView style={styles.container}>
        <ThemedText>Объект не найден</ThemedText>
      </ThemedView>
    );
  }

  const style = statusColors[object.status] || statusColors.normal;

  return (
    <ThemedView style={styles.container}>
      <SafeAreaView style={styles.safeArea}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <ThemedText type="defaultSemiBold">← Назад</ThemedText>
        </TouchableOpacity>

        <ScrollView style={{ width: '100%' }}>
          <ThemedText type="title" style={styles.title}>
            {object.name}
          </ThemedText>

          <View style={[styles.badge, { backgroundColor: style.bg, alignSelf: 'flex-start' }]}>
            <ThemedText style={{ color: style.text, fontSize: 12 }}>{style.label}</ThemedText>
          </View>

          <ThemedText type="defaultSemiBold" style={{ marginTop: Spacing.three }}>
            Этапы работ
          </ThemedText>
          <View style={styles.progressTrack}>
            <View style={[styles.progressFill, { width: `${object.progress}%`, backgroundColor: style.bar }]} />
          </View>
          <ThemedText type="small">Готовность: {object.progress}%</ThemedText>

          <TouchableOpacity
  style={styles.issuesButton}
  onPress={() => {
    console.log('Issues button clicked, object.id:', object.id);
    router.push(`/issues/${object.id}`);
  }}
>
  <ThemedText type="defaultSemiBold">Все замечания →</ThemedText>
</TouchableOpacity>
        </ScrollView>
      </SafeAreaView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  safeArea: { flex: 1, paddingHorizontal: Spacing.four, alignItems: 'flex-start' },
  backBtn: { marginBottom: Spacing.three },
  title: { marginBottom: Spacing.two },
  badge: { paddingHorizontal: 8, paddingVertical: 3, borderRadius: 20, marginBottom: Spacing.three },
  progressTrack: { height: 6, backgroundColor: '#f0f0f0', borderRadius: 4, overflow: 'hidden', marginTop: 6, marginBottom: 4, width: '100%' },
  progressFill: { height: '100%' },
  issuesButton: {
    marginTop: Spacing.four,
    paddingVertical: 12,
    borderRadius: 8,
    borderWidth: 0.5,
    borderColor: '#ddd',
    alignItems: 'center',
    width: '100%',
  },
});