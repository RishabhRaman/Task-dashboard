import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { UserPlus, Mail, User, Lock } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { AuthShell } from '../components/layout/AuthShell';
import { useAuth } from '../context/AuthContext';
import { Button } from '../ui/Button';
import { Card } from '../ui/Card';
import { Input } from '../ui/Input';

export function SignupPage() {
  const { signup } = useAuth();
  const navigate = useNavigate();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setFormError(null);
    setIsSubmitting(true);
    try {
      await signup({ name, email, password });
      // Small delay to ensure all state is updated before navigation
      await new Promise(resolve => setTimeout(resolve, 200));
      navigate('/dashboard', { replace: true });
    } catch (e: any) {
      // Handle validation errors
      if (e?.response?.data?.details?.errors) {
        const validationErrors = e.response.data.details.errors;
        const errorMessages = validationErrors.map((err: any) => `${err.field}: ${err.message}`).join(', ');
        setFormError(errorMessages || 'Validation failed');
      } else {
        setFormError(e?.response?.data?.message || e?.message || 'Signup failed. Please try again.');
      }
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <AuthShell>
      <Card className="w-full max-w-md" hover>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <div className="mb-6">
            <div className="mb-2 flex items-center gap-2">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary-600 text-white">
                <UserPlus size={24} />
              </div>
              <h2 className="text-2xl font-bold tracking-tight text-secondary-900 dark:text-secondary-50">
                Create account
              </h2>
            </div>
            <p className="text-sm text-secondary-600 dark:text-secondary-400">
              Start managing your tasks with a free account.
            </p>
          </div>

          <AnimatePresence mode="wait">
            {formError && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="mb-4 rounded-lg border border-danger-200 dark:border-danger-800 bg-danger-50 dark:bg-danger-900/30 px-4 py-3 text-sm text-danger-700 dark:text-danger-400"
              >
                {formError}
              </motion.div>
            )}
          </AnimatePresence>

          <form className="space-y-5" onSubmit={onSubmit}>
            <Input
              label="Full name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              autoComplete="name"
              leftIcon={<User size={18} />}
              placeholder="John Doe"
            />
            <Input
              label="Email address"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="email"
              leftIcon={<Mail size={18} />}
              placeholder="you@example.com"
            />
            <Input
              label="Password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="new-password"
              leftIcon={<Lock size={18} />}
              placeholder="At least 8 characters"
              helperText="Must be at least 8 characters long"
            />

            <Button className="w-full" disabled={isSubmitting} isLoading={isSubmitting} size="lg">
              Create account
            </Button>
          </form>

          <p className="mt-6 text-center text-sm text-secondary-600 dark:text-secondary-400">
            Already have an account?{' '}
            <Link
              className="font-semibold text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300 transition-colors"
              to="/login"
            >
              Sign in
            </Link>
          </p>
        </motion.div>
      </Card>
    </AuthShell>
  );
}


