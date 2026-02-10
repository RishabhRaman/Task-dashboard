import { useState } from 'react';
import { X } from 'lucide-react';
import { motion } from 'framer-motion';
import { Button } from '../../ui/Button';
import { Card } from '../../ui/Card';

export function TaskForm({
  onCreate,
  onCancel,
}: {
  onCreate: (input: { title: string; description?: string }) => Promise<void>;
  onCancel?: () => void;
}) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!title.trim()) return;

    setIsSubmitting(true);
    try {
      await onCreate({ title: title.trim(), description: description.trim() || undefined });
      setTitle('');
      setDescription('');
      if (onCancel) onCancel();
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
    >
      <Card>
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-lg font-semibold text-secondary-900 dark:text-secondary-50">Create New Task</h3>
          {onCancel && (
            <button
              onClick={onCancel}
              className="rounded-lg p-1 text-secondary-400 hover:bg-secondary-100 dark:hover:bg-secondary-800 hover:text-secondary-600 dark:hover:text-secondary-300 transition-colors"
            >
              <X size={20} />
            </button>
          )}
        </div>
        <form onSubmit={submit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-secondary-700 dark:text-secondary-300 mb-1.5">
              Task Title <span className="text-danger-500">*</span>
            </label>
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Enter task title..."
              required
              className="w-full rounded-lg border border-secondary-200 dark:border-secondary-700 bg-white dark:bg-secondary-800 px-3 py-2.5 text-sm text-secondary-900 dark:text-secondary-50 placeholder:text-secondary-400 dark:placeholder:text-secondary-500 outline-none transition-all focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-secondary-700 dark:text-secondary-300 mb-1.5">
              Description (Optional)
            </label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Add a description..."
              rows={4}
              className="w-full resize-none rounded-lg border border-secondary-200 dark:border-secondary-700 bg-white dark:bg-secondary-800 px-3 py-2.5 text-sm text-secondary-900 dark:text-secondary-50 placeholder:text-secondary-400 dark:placeholder:text-secondary-500 outline-none transition-all focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
            />
          </div>
          <div className="flex justify-end gap-3">
            {onCancel && (
              <Button variant="secondary" onClick={onCancel} disabled={isSubmitting}>
                Cancel
              </Button>
            )}
            <Button type="submit" disabled={isSubmitting} isLoading={isSubmitting}>
              Create Task
            </Button>
          </div>
        </form>
      </Card>
    </motion.div>
  );
}


