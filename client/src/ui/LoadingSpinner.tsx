import type { HTMLAttributes } from 'react';

type LoadingSpinnerProps = HTMLAttributes<HTMLDivElement> & {
  size?: 'sm' | 'md' | 'lg';
  label?: string;
};

const sizeStyles = {
  sm: 'h-4 w-4',
  md: 'h-8 w-8',
  lg: 'h-12 w-12',
};

export function LoadingSpinner({ size = 'md', label, className = '', ...props }: LoadingSpinnerProps) {
  return (
    <div className={`flex flex-col items-center gap-2 ${className}`} {...props}>
      <svg
        className={`${sizeStyles[size]} animate-spin text-primary-600 dark:text-primary-400`}
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 24 24"
      >
        <circle
          className="opacity-25"
          cx="12"
          cy="12"
          r="10"
          stroke="currentColor"
          strokeWidth="4"
        ></circle>
        <path
          className="opacity-75"
          fill="currentColor"
          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
        ></path>
      </svg>
      {label && (
        <p className="text-sm text-secondary-600 dark:text-secondary-400">{label}</p>
      )}
    </div>
  );
}
