import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import { getApiErrorMessage } from '../../../utils/helpers';
import { dateKey, type StatusFilter } from '../domain/taskRules';
import type { Task, TaskInput, TaskRepository } from '../types/task.types';

export function useTaskStore(repository: TaskRepository) {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [day, selectDay] = useState<string | null>(() => dateKey());
  const [status, setStatus] = useState<StatusFilter>('All');
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState('');
  const revision = useRef(0);

  const load = useCallback(() => {
    const request = ++revision.current;
    return repository.list().then(items => {
      if (request === revision.current) setTasks(items);
    }).catch(error => {
      if (request === revision.current) setLoadError(getApiErrorMessage(error));
    }).finally(() => {
      if (request === revision.current) setLoading(false);
    });
  }, [repository]);

  useEffect(() => {
    void load();
  }, [load]);

  function refresh() {
    setLoading(true);
    setLoadError('');
    return load();
  }

  // A refresh started before a successful mutation must not overwrite the saved task.
  function commit(id: number, saved?: Task) {
    revision.current++;
    setLoading(false);
    setTasks(current => {
      if (!saved) return current.filter(task => task.id !== id);
      if (!current.some(task => task.id === id)) return [saved, ...current];
      return current.map(task => task.id === id ? saved : task);
    });
    if (loading || loadError) void refresh();
  }

  async function save(input: TaskInput, existing?: { id: number; completed: boolean }) {
    const saved = existing
      ? await repository.update(existing.id, input, existing.completed)
      : await repository.create(input);
    commit(saved.id, saved);
    selectDay(saved.dueDate);
    setStatus('All');
  }

  async function toggle(task: Task) {
    commit(task.id, await repository.setCompleted(task.id, !task.completed));
  }

  async function remove(id: number) {
    await repository.remove(id);
    commit(id);
  }

  return {
    tasks, loading, loadError, refresh, day, selectDay, status, setStatus, save, toggle, remove,
    find: repository.find, categories: repository.categories,
  };
}

export const TasksContext = createContext<ReturnType<typeof useTaskStore> | null>(null);

export function useTasks() {
  const store = useContext(TasksContext);
  if (!store) throw new Error('useTasks requires TasksContext');
  return store;
}

export function useTaskAction() {
  const lock = useRef(false);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState('');

  async function run(action: () => Promise<void>) {
    if (lock.current) return;
    lock.current = true;
    setPending(true);
    setError('');
    try {
      await action();
    } catch (err) {
      setError(getApiErrorMessage(err));
    } finally {
      lock.current = false;
      setPending(false);
    }
  }

  return { pending, error, run };
}
