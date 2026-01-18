import * as React from 'react';
import { cn } from '@/lib/utils';

interface SkeletonProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'shimmer' | 'pulse';
}

const Skeleton = React.forwardRef<HTMLDivElement, SkeletonProps>(
  ({ className, variant = 'shimmer', ...props }, ref) => {
    const baseClasses = 'rounded-md bg-slate-800';
    
    const variantClasses = {
      default: '',
      shimmer: 'relative overflow-hidden before:absolute before:inset-0 before:-translate-x-full before:animate-[shimmer_2s_infinite] before:bg-gradient-to-r before:from-transparent before:via-slate-700/50 before:to-transparent',
      pulse: 'animate-pulse',
    };

    return (
      <div
        ref={ref}
        className={cn(baseClasses, variantClasses[variant], className)}
        {...props}
      />
    );
  }
);

Skeleton.displayName = 'Skeleton';

// Table Skeleton Component
interface TableSkeletonProps {
  rows?: number;
  columns?: number;
}

const TableSkeleton: React.FC<TableSkeletonProps> = ({ rows = 10, columns = 7 }) => {
  return (
    <div className="w-full space-y-3">
      {/* Header Skeleton */}
      <div className="flex gap-4 border-b border-slate-800 pb-3">
        {[...Array(columns)].map((_, i) => (
          <Skeleton key={`header-${i}`} className="h-4 flex-1" variant="shimmer" />
        ))}
      </div>
      
      {/* Row Skeletons */}
      {[...Array(rows)].map((_, rowIndex) => (
        <div key={`row-${rowIndex}`} className="flex gap-4 py-2">
          {[...Array(columns)].map((_, colIndex) => (
            <Skeleton
              key={`cell-${rowIndex}-${colIndex}`}
              className={cn(
                'h-6',
                colIndex === 0 ? 'w-1/6' : colIndex === 1 ? 'w-1/4' : 'flex-1'
              )}
              variant="shimmer"
            />
          ))}
        </div>
      ))}
    </div>
  );
};

export { Skeleton, TableSkeleton };
