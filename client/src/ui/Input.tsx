import { useState } from 'react';
import type { InputHTMLAttributes } from 'react';
import { Eye, EyeOff, AlertCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

type Props = InputHTMLAttributes<HTMLInputElement> & {
  label: string;
  error?: string | null;
  helperText?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
};

export function Input({
  label,
  error,
  helperText,
  leftIcon,
  rightIcon,
  type = 'text',
  className = '',
  ...props
}: Props) {
  const [showPassword, setShowPassword] = useState(false);
  const isPassword = type === 'password';
  const inputType = isPassword && showPassword ? 'text' : type;

  return (
    <label className="block">
      <span className="block text-sm font-medium text-secondary-700 dark:text-secondary-300 mb-1.5">
        {label}
      </span>
      <div className="relative">
        {leftIcon && (
          <div className="absolute left-3 top-1/2 -translate-y-1/2 text-secondary-400 dark:text-secondary-500">
            {leftIcon}
          </div>
        )}
        <input
          {...props}
          type={inputType}
          className={[
            'w-full rounded-lg border bg-white dark:bg-secondary-800 px-3 py-2.5 text-sm',
            'text-secondary-900 dark:text-secondary-50 placeholder:text-secondary-400 dark:placeholder:text-secondary-500',
            'outline-none transition-all duration-200',
            'focus:ring-2 focus:ring-primary-500 focus:border-primary-500',
            'disabled:opacity-50 disabled:cursor-not-allowed',
            error
              ? 'border-danger-300 dark:border-danger-700 focus:ring-danger-500 focus:border-danger-500'
              : 'border-secondary-200 dark:border-secondary-700',
            leftIcon ? 'pl-10' : '',
            (rightIcon || isPassword) ? 'pr-10' : '',
            className,
          ].join(' ')}
        />
        {isPassword ? (
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-secondary-400 dark:text-secondary-500 hover:text-secondary-600 dark:hover:text-secondary-300 transition-colors"
          >
            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        ) : (
          rightIcon && (
            <div className="absolute right-3 top-1/2 -translate-y-1/2 text-secondary-400 dark:text-secondary-500">
              {rightIcon}
            </div>
          )
        )}
      </div>
      <AnimatePresence mode="wait">
        {error && (
          <motion.div
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            className="mt-1.5 flex items-center gap-1.5 text-xs text-danger-600 dark:text-danger-400"
          >
            <AlertCircle size={14} />
            <span>{error}</span>
          </motion.div>
        )}
        {!error && helperText && (
          <motion.div
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            className="mt-1.5 text-xs text-secondary-500 dark:text-secondary-400"
          >
            {helperText}
          </motion.div>
        )}
      </AnimatePresence>
    </label>
  );
}


