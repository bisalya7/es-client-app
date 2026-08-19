import { useState, useEffect } from 'react';
import { StyleSheet, View, FlatList, ActivityIndicator, TouchableOpacity } from 'react-native';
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

type IssueItem = {
  id: number;
  title: string;
  description: string;
  status: string;
  created_at: string;
};

const API_BASE = 'http://192.168.0.100:8000';

export default function IssueFeedScreen() {
  const { objectId } = useLocalSearchParams();
  const router = useRouter();
  const [issues, setIssues] = useState<IssueItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
  console.log('Fetching issues for objectId:', objectId);
  fetch(`${API_BASE}/objects/${objectId}/issues`)
    .then((res) => res.json())
    .then((data) => {
      console.log('Received issues:', data);
      setIssues(data);
      setLoading(false);
    })
    .catch((err) => {
      console.error('Fetch error:', err);
      setLoading(false);
    });
}, [objectId]);

  const renderItem = ({ item }: { item: IssueItem }) => {
  const style = statusStyles[item.status] || statusStyles.open;
  return (
    <TouchableOpacity style={styles.card} onPress={() => router.push(`/issue/${item.id}`)}>
        <View style={styles.cardHeader}>
          <ThemedText type="defaultSemiBold" style={{ flex: 1 }}>
            {item.title}
          </ThemedText>
          <View style={[styles.badge, { backgroundColor: style.bg }]}>
            <ThemedText style={{ color: style.text, fontSize: 11 }}>{style.label}</ThemedText>
          </View>
        </View>
        <ThemedText type="small" style={{ opacity: 0.7, marginTop: 4 }}>
          {item.description}
        </ThemedText>
      </TouchableOpacity>
    );
  };

  return (
    <ThemedView style={styles.container}>
      <SafeAreaView style={styles.safeArea}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <ThemedText type="defaultSemiBold">← Назад</ThemedText>
        </TouchableOpacity>

        <ThemedText type="title" style={styles.title}>
          Замечания
        </ThemedText>

        {loading ? (
          <ActivityIndicator size="large" style={{ marginTop: Spacing.four }} />
        ) : issues.length === 0 ? (
          <ThemedText style={{ marginTop: Spacing.three }}>Замечаний пока нет</ThemedText>
        ) : (
          <FlatList
            data={issues}
            keyExtractor={(item) => item.id.toString()}
            renderItem={renderItem}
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
  safeArea: { flex: 1, paddingHorizontal: Spacing.four, alignItems: 'flex-start' },
  backBtn: { marginBottom: Spacing.three },
  title: { marginBottom: Spacing.three },
  card: {
    borderWidth: 0.5,
    borderColor: '#ddd',
    borderRadius: 12,
    padding: 14,
    width: '100%',
  },
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' },
  badge: { paddingHorizontal: 8, paddingVertical: 3, borderRadius: 20, marginLeft: 8 },
});