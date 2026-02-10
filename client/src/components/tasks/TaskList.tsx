import { motion, AnimatePresence } from 'framer-motion';
import { CheckSquare, Search } from 'lucide-react';
import type { Task } from '../../types/task';
import { TaskItem } from './TaskItem';
import { Card } from '../../ui/Card';

export function TaskList({
  tasks,
  onToggle,
  onDelete,
}: {
  tasks: Task[];
  onToggle: (id: string, nextStatus: 'pending' | 'completed') => Promise<void>;
  onDelete: (id: string) => Promise<void>;
}) {
  if (tasks.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-xl border border-dashed border-secondary-300 dark:border-secondary-700 bg-secondary-50/50 dark:bg-secondary-900/50 p-12 text-center"
      >
        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-secondary-100 dark:bg-secondary-800">
          <CheckSquare className="h-8 w-8 text-secondary-400 dark:text-secondary-500" />
        </div>
        <div className="text-lg font-semibold text-secondary-900 dark:text-secondary-50">No tasks found</div>
        <div className="mt-2 text-sm text-secondary-600 dark:text-secondary-400">
          Try adjusting your search or filters, or create your first task to get started.
        </div>
      </motion.div>
    );
  }

  return (
    <div className="space-y-3">
      <AnimatePresence mode="popLayout">
        {tasks.map((task, index) => (
          <motion.div
            key={task._id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, x: -20, scale: 0.95 }}
            transition={{ delay: index * 0.05 }}
          >
            <TaskItem task={task} onToggle={onToggle} onDelete={onDelete} />
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}


