export const priorities = ['Low', 'Medium', 'High'] as const;
export type Priority = (typeof priorities)[number];

export type Category = { id: number; name: string };

export type TaskInput = {
  title: string;
  description: string | null;
  dueDate: string;
  priority: Priority;
  categoryId: number | null;
};

export type Task = TaskInput & {
  id: number;
  categoryName: string | null;
  completed: boolean;
};

export interface TaskRepository {
  list(): Promise<Task[]>;
  find(id: number): Promise<Task>;
  categories(): Promise<Category[]>;
  create(input: TaskInput): Promise<Task>;
  update(id: number, input: TaskInput, completed: boolean): Promise<Task>;
  setCompleted(id: number, completed: boolean): Promise<Task>;
  remove(id: number): Promise<void>;
}
