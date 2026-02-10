import { ApiError } from '../utils/ApiError.js';
import { Task } from '../models/Task.js';

export async function createTask(userId, { title, description, status }) {
  const task = await Task.create({
    title,
    description: description ?? '',
    status: status ?? 'pending',
    createdBy: userId,
  });
  return task;
}

export async function listTasks(userId, { search, status }) {
  const query = { createdBy: userId };

  if (status) query.status = status;
  if (search) query.title = { $regex: search, $options: 'i' };

  return await Task.find(query).sort({ createdAt: -1 });
}

export async function updateTask(userId, taskId, updates) {
  const task = await Task.findOne({ _id: taskId, createdBy: userId });
  if (!task) throw new ApiError(404, 'Task not found');

  if (updates.title !== undefined) task.title = updates.title;
  if (updates.description !== undefined) task.description = updates.description;
  if (updates.status !== undefined) task.status = updates.status;

  await task.save();
  return task;
}

export async function deleteTask(userId, taskId) {
  const res = await Task.deleteOne({ _id: taskId, createdBy: userId });
  if (res.deletedCount === 0) throw new ApiError(404, 'Task not found');
}


