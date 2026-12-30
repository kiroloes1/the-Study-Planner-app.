import { useEffect, useState } from 'react';
import { ActivityIndicator, Text, View } from 'react-native';
import { getApiErrorMessage } from '../../../utils/helpers';
import { useTasks } from '../hooks/useTasks';
import { palette, ui } from '../styles/styles';
import type { Category } from '../types/task.types';
import { TaskButton } from './TaskActions';
import TaskSelect from './TaskSelect';

type Props = {
  value: number | null;
  initialName?: string | null;
  onChange: (id: number | null) => void;
};

export default function TaskCategory({ value, initialName, onChange }: Props) {
  const { categories } = useTasks();
  const [items, setItems] = useState<Category[]>([]);
  const [retry, setRetry] = useState(0);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState('');

  useEffect(() => {
    let active = true;
    categories().then(data => {
      if (active) setItems(data);
    }).catch(err => {
      if (active) setLoadError(getApiErrorMessage(err));
    }).finally(() => {
      if (active) setLoading(false);
    });
    return () => { active = false; };
  }, [categories, retry]);

  const options = items.map(item => ({ label: item.name, value: item.id }));
  if (value !== null && !items.some(item => item.id === value)) {
    options.push({ label: initialName || 'Assigned category', value });
  }

  return (
    <TaskSelect<number | null> label="Task Group" icon="briefcase" value={value}
      options={[{ value: null, label: 'Uncategorized' }, ...options]} onChange={onChange}>
      <View style={{ gap: 12, paddingVertical: 10 }}>
        {loading && <ActivityIndicator color={palette.purple} />}
        {!!loadError && <Text style={ui.error}>{loadError}</Text>}
        {!!loadError && <TaskButton label="Retry" onPress={() => {
          setLoadError('');
          setLoading(true);
          setRetry(n => n + 1);
        }} />}
      </View>
    </TaskSelect>
  );
}
