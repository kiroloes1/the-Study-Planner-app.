import { router } from 'expo-router';
import { useState } from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { dateKey, validateTask } from '../domain/taskRules';
import { useTaskAction, useTasks } from '../hooks/useTasks';
import { palette, ui } from '../styles/styles';
import type { Task, TaskInput } from '../types/task.types';
import TaskActions, { TaskButton } from './TaskActions';
import TaskCategory from './TaskCategory';
import TaskDatePicker from './TaskDatePicker';
import { TaskHeader, TaskPage } from './TaskPage';
import TaskPriority from './TaskPriority';
import TaskSelect from './TaskSelect';

export default function TaskForm({ task }: { task?: Task }) {
  const { day, save, remove } = useTasks();
  const { pending, error, run } = useTaskAction();
  const [draft, setDraft] = useState<TaskInput>(() => task ?? {
    title: '', description: null, categoryId: null, priority: 'Medium', dueDate: day ?? dateKey(),
  });
  const [completed, setCompleted] = useState(task?.completed ?? false);
  const [submitted, setSubmitted] = useState(false);
  const validation = validateTask(draft);
  const change = (patch: Partial<TaskInput>) => setDraft(current => ({ ...current, ...patch }));

  function submit() {
    setSubmitted(true);
    if (validation) return;
    void run(async () => {
      await save(draft, task && { id: task.id, completed });
      router.dismissTo('/tasks');
    });
  }

  return (
    <TaskPage>
      <TaskHeader title={task ? 'Edit Task' : 'Add Task'} />
      <KeyboardAvoidingView style={ui.fill} behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
        <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={styles.form}>
          <TaskCategory value={draft.categoryId} initialName={task?.categoryName} onChange={categoryId => change({ categoryId })} />
          <View style={ui.field}>
            <Text style={ui.label}>Task Name</Text>
            <TextInput accessibilityLabel="Task Name" style={styles.input} value={draft.title}
              editable={!pending} placeholder="Enter a task name" placeholderTextColor={palette.muted}
              onChangeText={title => change({ title })} />
          </View>
          {submitted && !!validation && <Text accessibilityRole="alert" style={ui.error}>{validation}</Text>}
          <View style={ui.field}>
            <Text style={ui.label}>Description</Text>
            <TextInput accessibilityLabel="Description" style={[styles.input, styles.description]}
              placeholder="Add details (optional)" placeholderTextColor={palette.muted}
              editable={!pending} value={draft.description ?? ''} multiline textAlignVertical="top"
              onChangeText={description => change({ description })} />
          </View>
          <TaskDatePicker value={draft.dueDate} onChange={dueDate => change({ dueDate })} />
          <TaskPriority value={draft.priority} onChange={priority => change({ priority })} />
          {task && (
            <TaskSelect label="Status" icon="checkbox" tint={palette.lavender}
              options={[{ value: 'active', label: 'To do' }, { value: 'done', label: 'Completed' }]}
              value={completed ? 'done' : 'active'} onChange={status => setCompleted(status === 'done')} />
          )}
          <View style={{ marginTop: 'auto', paddingTop: 16, gap: 10 }}>
            {!!error && <Text accessibilityRole="alert" style={ui.error}>{error}</Text>}
            {task ? (
              <TaskActions pending={pending} title={task.title} onEdit={submit}
                onDelete={() => run(async () => { await remove(task.id); router.dismissTo('/tasks'); })} />
            ) : (
              <TaskButton label="Add Task" busy={pending} onPress={submit} />
            )}
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </TaskPage>
  );
}

const styles = StyleSheet.create({
  form: { flexGrow: 1, gap: 18, paddingHorizontal: 24, paddingBottom: 28, paddingTop: 24 },
  input: { ...ui.text, padding: 0, minHeight: 24 },
  description: { minHeight: 100, fontSize: 14, lineHeight: 21 },
});
