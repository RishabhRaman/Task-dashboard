import { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { CheckSquare, Clock, Plus, Search, Filter, AlertCircle } from 'lucide-react';
import { AppShell } from '../components/layout/AppShell';
import { TaskForm } from '../components/tasks/TaskForm';
import { TaskList } from '../components/tasks/TaskList';
import { createTaskApi, deleteTaskApi, listTasksApi, updateTaskApi } from '../services/taskService';
import type { Task, TaskStatus } from '../types/task';
import { LoadingSpinner } from '../ui/LoadingSpinner';
import { Card } from '../ui/Card';
import { Skeleton } from '../ui/Skeleton';
import { useAuth } from '../context/AuthContext';

export function DashboardPage() {
  const { profile } = useAuth();
  const [tasks, setTasks] = useState<Task[]>([]);
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState<TaskStatus | 'all'>('all');
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [showTaskForm, setShowTaskForm] = useState(false);

  const query = useMemo(() => ({ search: search.trim() || undefined, status }), [search, status]);

  const stats = useMemo(() => {
    const total = tasks.length;
    const completed = tasks.filter((t) => t.status === 'completed').length;
    const pending = tasks.filter((t) => t.status === 'pending').length;
    return { total, completed, pending };
  }, [tasks]);

  async function load() {
    setError(null);
    setIsLoading(true);
    try {
      const data = await listTasksApi(query);
      setTasks(data);
    } catch (e: any) {
      setError(e?.response?.data?.message || 'Failed to load tasks');
    } finally {
      setIsLoading(false);
    }
  }

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [query.search, query.status]);

  async function onCreate(input: { title: string; description?: string }) {
    setError(null);
    const created = await createTaskApi(input);
    setTasks((prev) => [created, ...prev]);
    setShowTaskForm(false);
  }

  async function onToggle(id: string, nextStatus: TaskStatus) {
    setError(null);
    const updated = await updateTaskApi(id, { status: nextStatus });
    setTasks((prev) => prev.map((t) => (t._id === id ? updated : t)));
  }

  async function onDelete(id: string) {
    setError(null);
    await deleteTaskApi(id);
    setTasks((prev) => prev.filter((t) => t._id !== id));
  }

  return (
    <AppShell>
      <div className="flex flex-col gap-6">
        {/* Welcome Section */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-1"
        >
          <h1 className="text-3xl font-bold tracking-tight text-secondary-900 dark:text-secondary-50">
            Welcome back, {profile?.name?.split(' ')[0] || 'User'}! 👋
          </h1>
          <p className="text-secondary-600 dark:text-secondary-400">
            Here's an overview of your tasks and progress.
          </p>
        </motion.div>

        {/* Stats Cards */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <Card hover className="relative overflow-hidden">
              <div className="absolute right-4 top-4 rounded-full bg-primary-100 dark:bg-primary-900/30 p-3">
                <CheckSquare className="h-6 w-6 text-primary-600 dark:text-primary-400" />
              </div>
              <div className="pr-20">
                <p className="text-sm font-medium text-secondary-600 dark:text-secondary-400">Total Tasks</p>
                {isLoading ? (
                  <Skeleton className="mt-2 h-8 w-16" />
                ) : (
                  <p className="mt-2 text-3xl font-bold text-secondary-900 dark:text-secondary-50">
                    {stats.total}
                  </p>
                )}
              </div>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <Card hover className="relative overflow-hidden">
              <div className="absolute right-4 top-4 rounded-full bg-success-100 dark:bg-success-900/30 p-3">
                <CheckSquare className="h-6 w-6 text-success-600 dark:text-success-400" />
              </div>
              <div className="pr-20">
                <p className="text-sm font-medium text-secondary-600 dark:text-secondary-400">Completed</p>
                {isLoading ? (
                  <Skeleton className="mt-2 h-8 w-16" />
                ) : (
                  <p className="mt-2 text-3xl font-bold text-secondary-900 dark:text-secondary-50">
                    {stats.completed}
                  </p>
                )}
              </div>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <Card hover className="relative overflow-hidden sm:col-span-2 lg:col-span-1">
              <div className="absolute right-4 top-4 rounded-full bg-amber-100 dark:bg-amber-900/30 p-3">
                <Clock className="h-6 w-6 text-amber-600 dark:text-amber-400" />
              </div>
              <div className="pr-20">
                <p className="text-sm font-medium text-secondary-600 dark:text-secondary-400">Pending</p>
                {isLoading ? (
                  <Skeleton className="mt-2 h-8 w-16" />
                ) : (
                  <p className="mt-2 text-3xl font-bold text-secondary-900 dark:text-secondary-50">
                    {stats.pending}
                  </p>
                )}
              </div>
            </Card>
          </motion.div>
        </div>

        {/* Search and Filter Section */}
        <Card>
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <h2 className="text-xl font-bold tracking-tight text-secondary-900 dark:text-secondary-50">
                Your Tasks
              </h2>
              <p className="mt-1 text-sm text-secondary-600 dark:text-secondary-400">
                Manage and organize your tasks efficiently.
              </p>
            </div>

            <div className="flex w-full flex-col gap-3 md:w-auto md:flex-row md:items-center">
              <div className="relative w-full md:w-72">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-secondary-400" />
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search tasks..."
                  className="w-full rounded-lg border border-secondary-200 dark:border-secondary-700 bg-white dark:bg-secondary-800 pl-10 pr-3 py-2 text-sm text-secondary-900 dark:text-secondary-50 placeholder:text-secondary-400 dark:placeholder:text-secondary-500 outline-none transition-all focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                />
              </div>
              <div className="relative">
                <Filter className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-secondary-400 pointer-events-none" />
                <select
                  value={status}
                  onChange={(e) => setStatus(e.target.value as any)}
                  className="w-full rounded-lg border border-secondary-200 dark:border-secondary-700 bg-white dark:bg-secondary-800 pl-10 pr-3 py-2 text-sm text-secondary-900 dark:text-secondary-50 outline-none transition-all focus:ring-2 focus:ring-primary-500 focus:border-primary-500 appearance-none cursor-pointer"
                >
                  <option value="all">All Tasks</option>
                  <option value="pending">Pending</option>
                  <option value="completed">Completed</option>
                </select>
              </div>
            </div>
          </div>
        </Card>

        {/* Task Form */}
        {showTaskForm ? (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
          >
            <TaskForm onCreate={onCreate} onCancel={() => setShowTaskForm(false)} />
          </motion.div>
        ) : (
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => setShowTaskForm(true)}
            className="flex items-center justify-center gap-2 rounded-lg border-2 border-dashed border-secondary-300 dark:border-secondary-700 bg-secondary-50 dark:bg-secondary-900/50 px-4 py-3 text-sm font-semibold text-secondary-700 dark:text-secondary-300 transition-colors hover:border-primary-500 hover:bg-primary-50 dark:hover:bg-primary-900/20 hover:text-primary-600 dark:hover:text-primary-400"
          >
            <Plus size={20} />
            <span>Add New Task</span>
          </motion.button>
        )}

        {/* Error Message */}
        {error && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center gap-3 rounded-lg border border-danger-200 dark:border-danger-800 bg-danger-50 dark:bg-danger-900/30 px-4 py-3 text-sm text-danger-700 dark:text-danger-400"
          >
            <AlertCircle size={18} />
            <span>{error}</span>
          </motion.div>
        )}

        {/* Task List */}
        {isLoading ? (
          <div className="space-y-3">
            {[1, 2, 3].map((i) => (
              <Card key={i} padding="md">
                <div className="flex items-center justify-between">
                  <div className="flex-1 space-y-2">
                    <Skeleton height={20} width="60%" />
                    <Skeleton height={16} width="40%" />
                  </div>
                  <div className="flex gap-2">
                    <Skeleton height={36} width={100} />
                    <Skeleton height={36} width={80} />
                  </div>
                </div>
              </Card>
            ))}
          </div>
        ) : (
          <TaskList tasks={tasks} onToggle={onToggle} onDelete={onDelete} />
        )}
      </div>
    </AppShell>
  );
}


