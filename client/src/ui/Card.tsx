import type { PropsWithChildren } from 'react';
import { motion } from 'framer-motion';

type CardProps = PropsWithChildren & {
  className?: string;
  hover?: boolean;
  padding?: 'sm' | 'md' | 'lg' | 'none';
};

const paddingStyles = {
  sm: 'p-4',
  md: 'p-6',
  lg: 'p-8',
  none: '',
};

export function Card({ children, className = '', hover = false, padding = 'md' }: CardProps) {
  const baseStyles =
    'rounded-xl border border-secondary-200 dark:border-secondary-800 bg-white dark:bg-secondary-900 shadow-soft';

  const content = (
    <div className={[baseStyles, paddingStyles[padding], className].join(' ')}>{children}</div>
  );

  if (hover) {
    return (
      <motion.div
        whileHover={{ y: -2, boxShadow: '0 8px 24px 0 rgba(0, 0, 0, 0.12)' }}
        transition={{ duration: 0.2 }}
        className={[baseStyles, paddingStyles[padding], className].join(' ')}
      >
        {children}
      </motion.div>
    );
  }

  return content;
}


