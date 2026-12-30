import { router } from 'expo-router';
import { useMemo } from 'react';
import { ActivityIndicator, FlatList, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { TaskButton } from '../components/TaskActions';
import TaskCard from '../components/TaskCard';
import { TaskHeader, TaskPage } from '../components/TaskPage';
import { dateKey, filterTasks, formatDay, localDate, shiftDay } from '../domain/taskRules';
import { useTasks } from '../hooks/useTasks';
import { font, palette, shadow, ui } from '../styles/styles';

function DayStrip() {
  const { day, selectDay, status, setStatus } = useTasks();
  const today = dateKey();
  const center = day ?? today;
  return (
    <>
      <View style={styles.days}>
        {[-2, -1, 0, 1, 2].map(offset => {
          const key = shiftDay(center, offset);
          const date = localDate(key);
          const selected = key === day;
          const active = selected && styles.white;
          return (
            <Pressable key={key} accessibilityRole="button" accessibilityLabel={formatDay(key)}
              aria-pressed={selected} onPress={() => selectDay(key)}
              style={[styles.day, selected && styles.active]}>
              <Text style={[ui.label, active]}>{date.toLocaleDateString('en-US', { month: 'short' })}</Text>
              <Text style={[ui.title, active]}>{date.getDate()}</Text>
              <Text style={[ui.label, active]}>{date.toLocaleDateString('en-US', { weekday: 'short' })}</Text>
            </Pressable>
          );
        })}
      </View>
      <View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.filters}>
          {(['All', 'To do', 'Completed'] as const).map(item => (
            <Pressable key={item} accessibilityRole="button" aria-pressed={item === status}
              style={[styles.chip, item === status && styles.active]} onPress={() => setStatus(item)}>
              <Text style={[styles.chipText, item === status && styles.white]}>{item}</Text>
            </Pressable>
          ))}
          <Pressable accessibilityRole="button" style={[styles.chip, !day && styles.active]} aria-pressed={!day}
            onPress={() => selectDay(day ? null : today)}>
            <Text style={[styles.chipText, !day && styles.white]}>All dates</Text>
          </Pressable>
          {day && day !== today && (
            <Pressable accessibilityRole="button" style={styles.chip} onPress={() => selectDay(today)}>
              <Text style={styles.chipText}>Today</Text>
            </Pressable>
          )}
        </ScrollView>
      </View>
    </>
  );
}

export default function TasksScreen() {
  const { day, status, tasks, refresh, loading, loadError } = useTasks();
  const visible = useMemo(() => filterTasks(tasks, day, status), [tasks, day, status]);
  const title = day === null ? 'All Tasks' : day === dateKey() ? 'Today’s Tasks' : formatDay(day);

  return (
    <TaskPage tab>
      <TaskHeader title={title} back={() => router.dismissTo('/')} />
      <FlatList key={`${day}-${status}`} data={visible} keyExtractor={task => String(task.id)}
        renderItem={({ item }) => <TaskCard task={item} />}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.list} onRefresh={refresh} refreshing={loading && tasks.length > 0}
        ListHeaderComponent={
          <>
            <DayStrip />
            {!!loadError && (
              <View style={styles.notice}>
                <Text style={ui.error}>{loadError}</Text>
                <TaskButton label="Retry" onPress={refresh} />
              </View>
            )}
          </>
        }
        ListEmptyComponent={
          <View style={[ui.center, styles.notice]}>
            {loading ? <ActivityIndicator color={palette.purple} /> : !loadError && (
              <>
                <Text style={ui.title}>{status === 'All' ? 'No tasks yet' : 'No matching tasks'}</Text>
                <Text style={ui.label}>{day ? formatDay(day) : 'All dates'}</Text>
                <TaskButton label="Add a task" onPress={() => router.push('/task/new')} />
              </>
            )}
          </View>
        }
      />
    </TaskPage>
  );
}

const styles = StyleSheet.create({
  list: { paddingHorizontal: 22, paddingBottom: 56, gap: 16 },
  days: { flexDirection: 'row', gap: 8, paddingTop: 14, paddingBottom: 22 },
  day: { ...shadow, flex: 1, alignItems: 'center', justifyContent: 'center', gap: 6, backgroundColor: 'white', borderRadius: 14, minHeight: 88 },
  filters: { gap: 9, paddingBottom: 6 },
  chip: { backgroundColor: palette.lavender, borderRadius: 10, minHeight: 42, justifyContent: 'center', paddingHorizontal: 16 },
  chipText: { color: '#5233A6', fontFamily: font.medium, fontSize: 13 },
  active: { backgroundColor: palette.purple },
  white: { color: 'white' },
  notice: { gap: 14, paddingVertical: 22 },
});
