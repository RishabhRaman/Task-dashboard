import { createTask, listTasks, updateTask, deleteTask } from '../services/taskService.js';

export async function createTaskController(req, res) {
  const task = await createTask(req.user.sub, req.body);
  return res.status(201).json({ task });
}

export async function listTasksController(req, res) {
  const { search, status } = req.query;
  const tasks = await listTasks(req.user.sub, { search, status });
  return res.status(200).json({ tasks });
}

export async function updateTaskController(req, res) {
  const task = await updateTask(req.user.sub, req.params.id, req.body);
  return res.status(200).json({ task });
}

export async function deleteTaskController(req, res) {
  await deleteTask(req.user.sub, req.params.id);
  return res.status(204).send();
}


