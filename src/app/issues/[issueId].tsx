import { useState, useEffect } from 'react';
import { StyleSheet, View, ActivityIndicator, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useLocalSearchParams, useRouter } from 'expo-router';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Spacing } from '@/constants/theme';

const statusStyles: Record<string, { bg: string; text: string; label: string }> = {
  open: { bg: '#FCEBEB', text: '#791F1F', label: 'Открыто' },
  in_review: { bg: '#FAEEDA', text: '#854F0B', label: 'Проверка' },
  resolved: { bg: '#EAF3DE', text: '#3B6D11', label: 'Устранено' },
};

type IssueDetail = {
  id: number;
  title: string;
  description: string;
  status: string;
  object_id: number;
  created_at: string;
};

const API_BASE = 'http://192.168.0.100:8000';

export default function IssueDetailScreen() {
  const { issueId } = useLocalSearchParams();
  const router = useRouter();
  const [issue, setIssue] = useState<IssueDetail | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`${API_BASE}/issues/${issueId}`)
      .then((res) => res.json())
      .then((data) => {
        setIssue(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, [issueId]);

  if (loading) {
    return (
      <ThemedView style={styles.container}>
        <ActivityIndicator size="large" style={{ marginTop: 60 }} />
      </ThemedView>
    );
  }

  if (!issue) {
    return (
      <ThemedView style={styles.container}>
        <ThemedText>Замечание не найдено</ThemedText>
      </ThemedView>
    );
  }

  const style = statusStyles[issue.status] || statusStyles.open;

  return (
    <ThemedView style={styles.container}>
      <SafeAreaView style={styles.safeArea}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <ThemedText type="defaultSemiBold">← Назад</ThemedText>
        </TouchableOpacity>

        <ScrollView style={{ width: '100%' }}>
          <View style={styles.photoPlaceholder}>
            <ThemedText style={{ opacity: 0.4 }}>Фото</ThemedText>
          </View>

          <View style={styles.headerRow}>
            <ThemedText type="title" style={{ flex: 1 }}>
              {issue.title}
            </ThemedText>
            <View style={[styles.badge, { backgroundColor: style.bg }]}>
              <ThemedText style={{ color: style.text, fontSize: 12 }}>{style.label}</ThemedText>
            </View>
          </View>

          <ThemedText style={{ marginTop: Spacing.two, opacity: 0.8, lineHeight: 20 }}>
            {issue.description}
          </ThemedText>

          <ThemedText type="small" style={{ marginTop: Spacing.three, opacity: 0.5 }}>
            Обнаружено: {new Date(issue.created_at).toLocaleDateString('ru-RU')}
          </ThemedText>
        </ScrollView>
      </SafeAreaView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  safeArea: { flex: 1, paddingHorizontal: Spacing.four, alignItems: 'flex-start' },
  backBtn: { marginBottom: Spacing.three },
  photoPlaceholder: {
    width: '100%',
    height: 180,
    borderRadius: 12,
    backgroundColor: '#f0f0f0',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing.three,
  },
  headerRow: { flexDirection: 'row', alignItems: 'flex-start', gap: 8, width: '100%' },
  badge: { paddingHorizontal: 8, paddingVertical: 3, borderRadius: 20 },
});