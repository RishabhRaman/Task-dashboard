import { api } from './api';
import type { Task, TaskStatus } from '../types/task';

export async function listTasksApi(params: { search?: string; status?: TaskStatus | 'all' }) {
  const query: Record<string, string> = {};
  if (params.search) query.search = params.search;
  if (params.status && params.status !== 'all') query.status = params.status;

  const { data } = await api.get<{ tasks: Task[] }>('/api/tasks', { params: query });
  return data.tasks;
}

export async function createTaskApi(input: { title: string; description?: string }) {
  const { data } = await api.post<{ task: Task }>('/api/tasks', input);
  return data.task;
}

export async function updateTaskApi(taskId: string, input: Partial<Pick<Task, 'title' | 'description' | 'status'>>) {
  const { data } = await api.put<{ task: Task }>(`/api/tasks/${taskId}`, input);
  return data.task;
}

export async function deleteTaskApi(taskId: string) {
  await api.delete(`/api/tasks/${taskId}`);
}


