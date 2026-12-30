import { useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from 'react';
import { ActivityIndicator, Text, View } from 'react-native';
import { getApiErrorMessage } from '../../../utils/helpers';
import { TaskButton } from '../components/TaskActions';
import TaskForm from '../components/TaskForm';
import { TaskHeader, TaskPage } from '../components/TaskPage';
import { useTasks } from '../hooks/useTasks';
import { palette, ui } from '../styles/styles';
import type { Task } from '../types/task.types';

export default function EditTaskScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const taskId = Number(id);
  const { find, tasks } = useTasks();
  const [fetched, setFetched] = useState<Task>();
  const [error, setError] = useState('');
  const [retry, setRetry] = useState(0);
  const existing = tasks.find(task => task.id === taskId);
  const valid = Number.isSafeInteger(taskId) && taskId > 0;

  useEffect(() => {
    if (existing || !valid) return;
    let active = true;
    find(taskId).then(data => {
      if (active) setFetched(data);
    }).catch(err => {
      if (active) setError(getApiErrorMessage(err));
    });
    return () => { active = false; };
  }, [existing, find, retry, taskId, valid]);

  const task = existing ?? (fetched?.id === taskId ? fetched : undefined);
  if (task) return <TaskForm key={task.id} task={task} />;

  return (
    <TaskPage>
      <TaskHeader title="Edit Task" />
      <View style={[ui.fill, ui.center, { gap: 16, padding: 24 }]}>
        {!valid ? <Text style={ui.error}>Invalid task link.</Text> : error ? (
          <>
            <Text style={ui.error}>{error}</Text>
            <TaskButton label="Retry" onPress={() => { setError(''); setRetry(n => n + 1); }} />
          </>
        ) : <ActivityIndicator color={palette.purple} />}
      </View>
    </TaskPage>
  );
}
