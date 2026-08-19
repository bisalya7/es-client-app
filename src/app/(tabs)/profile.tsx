import { View, StyleSheet, Switch } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useState } from 'react';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Spacing } from '@/constants/theme';

export default function ProfileScreen() {
  const [criticalAlerts, setCriticalAlerts] = useState(true);
  const [weeklySummary, setWeeklySummary] = useState(true);
  const [scheduleUpdates, setScheduleUpdates] = useState(false);

  return (
    <ThemedView style={styles.container}>
      <SafeAreaView style={styles.safeArea}>
        <ThemedText type="title" style={styles.header}>
          Профиль
        </ThemedText>

        <View style={styles.userBlock}>
          <View style={styles.avatar}>
            <ThemedText type="defaultSemiBold" style={{ color: '#791F1F' }}>
              ЕА
            </ThemedText>
          </View>
          <View>
            <ThemedText type="defaultSemiBold">Ержан Абдрахманов</ThemedText>
            <ThemedText type="small" style={{ opacity: 0.6 }}>
              Директор по строительству
            </ThemedText>
          </View>
        </View>

        <ThemedText type="defaultSemiBold" style={styles.sectionTitle}>
          Уведомления
        </ThemedText>

        <View style={styles.row}>
          <View>
            <ThemedText>Критичные замечания</ThemedText>
            <ThemedText type="small" style={{ opacity: 0.6 }}>
              Мгновенно
            </ThemedText>
          </View>
          <Switch value={criticalAlerts} onValueChange={setCriticalAlerts} />
        </View>

        <View style={styles.row}>
          <View>
            <ThemedText>Еженедельная сводка</ThemedText>
            <ThemedText type="small" style={{ opacity: 0.6 }}>
              По понедельникам
            </ThemedText>
          </View>
          <Switch value={weeklySummary} onValueChange={setWeeklySummary} />
        </View>

        <View style={styles.row}>
          <View>
            <ThemedText>Обновления графика</ThemedText>
            <ThemedText type="small" style={{ opacity: 0.6 }}>
              При изменении статуса
            </ThemedText>
          </View>
          <Switch value={scheduleUpdates} onValueChange={setScheduleUpdates} />
        </View>
      </SafeAreaView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  safeArea: { flex: 1, paddingHorizontal: Spacing.four, alignItems: 'flex-start' },
  header: { marginBottom: Spacing.four },
  userBlock: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    marginBottom: Spacing.four,
    paddingBottom: Spacing.three,
    borderBottomWidth: 0.5,
    borderBottomColor: '#ddd',
    width: '100%',
  },
  avatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#FCEBEB',
    alignItems: 'center',
    justifyContent: 'center',
  },
  sectionTitle: { marginBottom: Spacing.two, opacity: 0.7 },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: '100%',
    paddingVertical: 14,
    borderBottomWidth: 0.5,
    borderBottomColor: '#eee',
  },
});