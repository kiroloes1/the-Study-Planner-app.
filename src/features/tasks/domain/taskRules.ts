import type { Task, TaskInput } from '../types/task.types';

export type StatusFilter = 'All' | 'To do' | 'Completed';

const pad = (value: number) => String(value).padStart(2, '0');

// A due date is a calendar day. Converting it to UTC can change the day.
export function dateKey(date = new Date()): string {
  return `${date.getFullYear().toString().padStart(4, '0')}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

export function localDate(key: string): Date {
  return new Date(`${key}T12:00:00`);
}

export function shiftDay(key: string, offset: number): string {
  const date = localDate(key);
  date.setDate(date.getDate() + offset);
  return dateKey(date);
}

export function formatDay(key: string): string {
  return localDate(key).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
}

export function validateTask(input: TaskInput): string | null {
  if (!input.title.trim()) return 'Enter a task name.';
  if (!/^\d{4}-\d{2}-\d{2}$/.test(input.dueDate) || dateKey(localDate(input.dueDate)) !== input.dueDate) {
    return 'Select a valid due date.';
  }
  return null;
}

export function filterTasks(tasks: Task[], day: string | null, status: StatusFilter): Task[] {
  return tasks.filter(task =>
    (day === null || task.dueDate === day) &&
    (status === 'All' || task.completed === (status === 'Completed'))
  );
}

