import type { PropsWithChildren } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CheckCircle2, Code, Database, Shield, Zap } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';

export function AuthShell({ children }: PropsWithChildren) {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 via-white to-secondary-50 dark:from-secondary-950 dark:via-secondary-900 dark:to-primary-950">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-grid-pattern opacity-5 dark:opacity-10" />
      
      <div className="relative mx-auto max-w-7xl px-4 py-8 lg:py-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8 flex items-center justify-between"
        >
          <Link
            to="/"
            className="flex items-center gap-2 text-xl font-bold tracking-tight text-secondary-900 dark:text-secondary-50"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary-600 text-white">
              TD
            </div>
            <span>Task Dashboard</span>
          </Link>
          <div className="flex items-center gap-4">
            <button
              onClick={toggleTheme}
              className="rounded-lg p-2 text-secondary-600 dark:text-secondary-400 hover:bg-white/50 dark:hover:bg-secondary-800 transition-colors"
              aria-label="Toggle theme"
            >
              {theme === 'light' ? (
                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
                </svg>
              ) : (
                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
              )}
            </button>
          </div>
        </motion.div>

        <div className="grid gap-8 lg:grid-cols-2 lg:items-center lg:gap-12">
          {/* Left Side - Marketing Content */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="hidden lg:block"
          >
            <h1 className="text-4xl font-bold tracking-tight text-secondary-900 dark:text-secondary-50 lg:text-5xl">
              Welcome to your
              <span className="bg-gradient-to-r from-primary-600 to-primary-400 bg-clip-text text-transparent">
                {' '}Task Dashboard
              </span>
            </h1>
            <p className="mt-4 text-lg text-secondary-600 dark:text-secondary-400">
              A modern, production-ready task management application built with best practices.
            </p>

            {/* Features */}
            <div className="mt-8 space-y-4">
              {[
                { icon: Shield, text: 'Secure JWT Authentication' },
                { icon: Zap, text: 'Lightning Fast Performance' },
                { icon: Code, text: 'Modern React + TypeScript' },
                { icon: Database, text: 'Scalable MongoDB Backend' },
              ].map((feature, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2 + idx * 0.1 }}
                  className="flex items-center gap-3"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary-100 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400">
                    <feature.icon size={20} />
                  </div>
                  <span className="text-secondary-700 dark:text-secondary-300">{feature.text}</span>
                </motion.div>
              ))}
            </div>

            {/* Tech Stack Cards */}
            <div className="mt-8 grid grid-cols-2 gap-4">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="rounded-xl border border-secondary-200 dark:border-secondary-800 bg-white/50 dark:bg-secondary-900/50 backdrop-blur-sm p-4 shadow-soft"
              >
                <div className="font-semibold text-secondary-900 dark:text-secondary-50">Frontend</div>
                <div className="mt-1 text-sm text-secondary-600 dark:text-secondary-400">
                  React + Vite + Tailwind
                </div>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                className="rounded-xl border border-secondary-200 dark:border-secondary-800 bg-white/50 dark:bg-secondary-900/50 backdrop-blur-sm p-4 shadow-soft"
              >
                <div className="font-semibold text-secondary-900 dark:text-secondary-50">Backend</div>
                <div className="mt-1 text-sm text-secondary-600 dark:text-secondary-400">
                  Express + MongoDB
                </div>
              </motion.div>
            </div>
          </motion.div>

          {/* Right Side - Auth Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="flex items-center justify-center"
          >
            {children}
          </motion.div>
        </div>
      </div>
    </div>
  );
}


