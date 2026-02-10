import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Home, AlertCircle } from 'lucide-react';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';

export function NotFoundPage() {
  return (
    <div className="min-h-screen grid place-items-center bg-secondary-50 dark:bg-secondary-950 px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md"
      >
        <Card hover className="text-center">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', delay: 0.2 }}
            className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-danger-100 dark:bg-danger-900/30"
          >
            <AlertCircle className="h-10 w-10 text-danger-600 dark:text-danger-400" />
          </motion.div>
          <div className="text-6xl font-bold text-secondary-300 dark:text-secondary-700">404</div>
          <h1 className="mt-2 text-2xl font-bold tracking-tight text-secondary-900 dark:text-secondary-50">
            Page not found
          </h1>
          <p className="mt-2 text-sm text-secondary-600 dark:text-secondary-400">
            The page you're looking for doesn't exist or has been moved.
          </p>
          <Link to="/dashboard" className="mt-6 inline-block">
            <Button>
              <Home size={18} />
              <span>Go to Dashboard</span>
            </Button>
          </Link>
        </Card>
      </motion.div>
    </div>
  );
}


