import api from '../../../services/api/apiClient';
import type { Category, TaskRepository } from '../types/task.types';
import { fromApi, toApi, type TaskResponse } from './taskMapper';

export const tasksService: TaskRepository = {
  async list() {
    const { data } = await api.get<TaskResponse[]>('/tasks/');
    return data.map(fromApi);
  },

  async find(id) {
    const { data } = await api.get<TaskResponse>(`/tasks/${id}`);
    return fromApi(data);
  },

  async categories() {
    const { data } = await api.get<Category[]>('/categories/');
    return data;
  },

  async create(input) {
    const { data } = await api.post<TaskResponse>('/tasks/', toApi(input));
    return fromApi(data);
  },

  async update(id, input, completed) {
    const { data } = await api.put<TaskResponse>(`/tasks/${id}`, { ...toApi(input), completed });
    return fromApi(data);
  },

  async setCompleted(id, completed) {
    const action = completed ? 'complete' : 'undo';
    const { data } = await api.patch<TaskResponse>(`/tasks/${id}/${action}`);
    return fromApi(data);
  },

  async remove(id) {
    await api.delete(`/tasks/${id}`);
  },
};
