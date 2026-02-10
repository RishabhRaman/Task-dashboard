import { useState } from 'react';
import { CheckCircle2, Circle, Trash2, Edit2, Calendar } from 'lucide-react';
import { motion } from 'framer-motion';
import type { Task } from '../../types/task';
import { Button } from '../../ui/Button';
import { Badge } from '../../ui/Badge';
import { Card } from '../../ui/Card';
import { ConfirmDialog } from '../../ui/Modal';

export function TaskItem({
  task,
  onToggle,
  onDelete,
}: {
  task: Task;
  onToggle: (id: string, nextStatus: 'pending' | 'completed') => Promise<void>;
  onDelete: (id: string) => Promise<void>;
}) {
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  const handleDelete = async () => {
    setIsDeleting(true);
    try {
      await onDelete(task._id);
      setShowDeleteConfirm(false);
    } finally {
      setIsDeleting(false);
    }
  };

  const handleToggle = () => {
    onToggle(task._id, task.status === 'completed' ? 'pending' : 'completed');
  };

  return (
    <>
      <Card hover className="group">
        <div className="flex items-start gap-4">
          {/* Checkbox */}
          <button
            onClick={handleToggle}
            className="mt-1 shrink-0 rounded-full p-1 transition-colors hover:bg-secondary-100 dark:hover:bg-secondary-800"
          >
            {task.status === 'completed' ? (
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="text-success-600 dark:text-success-400"
              >
                <CheckCircle2 size={24} />
              </motion.div>
            ) : (
              <Circle size={24} className="text-secondary-400 dark:text-secondary-500" />
            )}
          </button>

          {/* Content */}
          <div className="min-w-0 flex-1">
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2 flex-wrap">
                  <Badge variant={task.status === 'completed' ? 'success' : 'warning'}>
                    {task.status}
                  </Badge>
                  <h3
                    className={[
                      'font-semibold text-secondary-900 dark:text-secondary-50',
                      task.status === 'completed' ? 'line-through opacity-60' : '',
                    ].join(' ')}
                  >
                    {task.title}
                  </h3>
                </div>
                {task.description && (
                  <p className="mt-2 text-sm text-secondary-600 dark:text-secondary-400 line-clamp-2">
                    {task.description}
                  </p>
                )}
                <div className="mt-3 flex items-center gap-4 text-xs text-secondary-500 dark:text-secondary-400">
                  <div className="flex items-center gap-1.5">
                    <Calendar size={14} />
                    <span>{new Date(task.createdAt).toLocaleDateString()}</span>
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="flex shrink-0 items-center gap-2 opacity-0 transition-opacity group-hover:opacity-100">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={handleToggle}
                  className="!opacity-100"
                >
                  {task.status === 'completed' ? (
                    <>
                      <Circle size={16} />
                      <span className="hidden sm:inline">Mark Pending</span>
                    </>
                  ) : (
                    <>
                      <CheckCircle2 size={16} />
                      <span className="hidden sm:inline">Mark Done</span>
                    </>
                  )}
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setShowDeleteConfirm(true)}
                  className="!opacity-100 text-danger-600 dark:text-danger-400 hover:bg-danger-50 dark:hover:bg-danger-900/20"
                >
                  <Trash2 size={16} />
                  <span className="hidden sm:inline">Delete</span>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </Card>

      <ConfirmDialog
        isOpen={showDeleteConfirm}
        onClose={() => setShowDeleteConfirm(false)}
        onConfirm={handleDelete}
        title="Delete Task"
        message="Are you sure you want to delete this task? This action cannot be undone."
        confirmText="Delete"
        cancelText="Cancel"
        variant="danger"
        isLoading={isDeleting}
      />
    </>
  );
}


