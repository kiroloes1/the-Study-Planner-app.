import type { Task, TaskInput } from '../types/task.types';

export type TaskResponse = {
  id: number;
  title: string;
  description: string | null;
  due_date: string;
  priority: string;
  category_id: number | null;
  category_name: string | null;
  completed: boolean;
};

export function fromApi(data: TaskResponse): Task {
  const priority = data.priority.trim().toLowerCase();
  return {
    id: data.id,
    title: data.title,
    description: data.description,
    dueDate: data.due_date,
    categoryId: data.category_id,
    categoryName: data.category_name,
    priority: priority === 'high' ? 'High' : priority === 'low' ? 'Low' : 'Medium',
    completed: data.completed,
  };
}

export function toApi(input: TaskInput) {
  return {
    title: input.title.trim(),
    description: input.description?.trim() || null,
    due_date: input.dueDate,
    priority: input.priority.toLowerCase(),
    category_id: input.categoryId,
  };
}
