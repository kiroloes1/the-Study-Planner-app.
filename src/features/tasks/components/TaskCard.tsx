import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { memo } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { formatDay } from '../domain/taskRules';
import { useTaskAction, useTasks } from '../hooks/useTasks';
import { font, palette, ui } from '../styles/styles';
import type { Task } from '../types/task.types';
import TaskActions from './TaskActions';

const priorityColors = {
  High: ['#B22660', '#FFE4EF'],
  Medium: ['#6235BA', '#EDE6FF'],
  Low: ['#086F83', '#DFF5FD'],
};

function TaskCard({ task }: { task: Task }) {
  const { toggle, remove } = useTasks();
  const { pending, error, run } = useTaskAction();
  const [color, backgroundColor] = priorityColors[task.priority];

  return (
    <View style={ui.tile}>
      <View style={ui.between}>
        <Text numberOfLines={1} style={[ui.label, ui.fill]}>{task.categoryName || 'Uncategorized'}</Text>
        <View style={[styles.priority, { backgroundColor }]}>
          <Ionicons name="flag" size={13} color={color} />
          <Text style={[styles.priorityLabel, { color }]}>{task.priority}</Text>
        </View>
      </View>
      <Text style={[ui.text, styles.name, task.completed && styles.done]}>{task.title}</Text>
      <View style={ui.between}>
        <View style={[ui.row, ui.fill, { gap: 6 }]}>
          <Ionicons name="time-outline" size={16} color={palette.purple} />
          <Text style={[ui.label, { flexShrink: 1 }]}>{formatDay(task.dueDate)}</Text>
        </View>
        <Pressable accessibilityRole="checkbox" aria-checked={task.completed}
          accessibilityLabel={`${task.completed ? 'Reopen' : 'Complete'} ${task.title}`}
          hitSlop={5} disabled={pending} style={styles.status} onPress={() => run(() => toggle(task))}>
          <Ionicons name={task.completed ? 'checkmark-circle' : 'ellipse-outline'} size={17} color={palette.purple} />
          <Text style={styles.statusText}>{task.completed ? 'Completed' : 'To do'}</Text>
        </Pressable>
      </View>
      {!!error && <Text accessibilityRole="alert" style={ui.error}>{error}</Text>}
      <TaskActions title={task.title} pending={pending}
        onEdit={() => router.push(`/task/${task.id}`)} onDelete={() => run(() => remove(task.id))} />
    </View>
  );
}

export default memo(TaskCard);

const styles = StyleSheet.create({
  name: { fontSize: 17, fontFamily: font.semi },
  done: { color: palette.muted, textDecorationLine: 'line-through' },
  priority: { flexDirection: 'row', alignItems: 'center', gap: 4, borderRadius: 8, paddingHorizontal: 8, paddingVertical: 5 },
  priorityLabel: { fontFamily: font.medium, fontSize: 11 },
  status: { flexDirection: 'row', gap: 5, alignItems: 'center', minHeight: 34, borderRadius: 12, paddingHorizontal: 8, backgroundColor: palette.lavender },
  statusText: { fontFamily: font.medium, fontSize: 12, color: '#512DB8' },
});
