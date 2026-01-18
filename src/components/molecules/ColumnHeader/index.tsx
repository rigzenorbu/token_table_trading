'use client';

import * as React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import * as Tooltip from '@radix-ui/react-tooltip';
import { cn } from '@/lib/utils';
import { TableSortConfig } from '@/lib/types';

interface ColumnHeaderProps {
  label: string;
  accessor: string;
  sortable?: boolean;
  sortConfig: TableSortConfig | null;
  onSort?: (accessor: string) => void;
  tooltip?: string;
  align?: 'left' | 'center' | 'right';
  className?: string;
}

const ColumnHeader = React.memo<ColumnHeaderProps>(
  ({ label, accessor, sortable = false, sortConfig, onSort, tooltip, align = 'left', className }) => {
    const [isHovered, setIsHovered] = React.useState(false);
    
    const isSorted = sortConfig?.key === accessor;
    const sortDirection = isSorted ? sortConfig.direction : null;

    const handleClick = () => {
      if (sortable && onSort) {
        onSort(accessor);
      }
    };

    const SortIcon = ({ direction }: { direction: 'asc' | 'desc' | null }) => {
      if (!direction) {
        return (
          <svg
            className="h-4 w-4 text-slate-600 group-hover:text-slate-400 transition-colors"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16V4m0 0L3 8m4-4l4 4m6 0v12m0 0l4-4m-4 4l-4-4" />
          </svg>
        );
      }

      return (
        <motion.svg
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="h-4 w-4 text-blue-400"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          {direction === 'asc' ? (
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
          ) : (
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          )}
        </motion.svg>
      );
    };

    const alignmentClasses = {
      left: 'justify-start text-left',
      center: 'justify-center text-center',
      right: 'justify-end text-right',
    };

    const content = (
      <th
        onClick={handleClick}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className={cn(
          'group px-4 py-3 text-xs font-semibold uppercase tracking-wider transition-colors',
          sortable && 'cursor-pointer select-none hover:bg-slate-800/50',
          isSorted ? 'text-blue-400' : 'text-slate-400',
          className
        )}
      >
        <div className={cn('flex items-center gap-2', alignmentClasses[align])}>
          <span className="transition-colors group-hover:text-slate-200">
            {label}
          </span>
          
          {sortable && (
            <AnimatePresence mode="wait">
              <motion.div
                key={sortDirection || 'default'}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.15 }}
              >
                <SortIcon direction={sortDirection} />
              </motion.div>
            </AnimatePresence>
          )}

          {tooltip && isHovered && (
            <div className="ml-1">
              <svg
                className="h-3 w-3 text-slate-500"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path
                  fillRule="evenodd"
                  d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z"
                  clipRule="evenodd"
                />
              </svg>
            </div>
          )}
        </div>
      </th>
    );

    if (!tooltip) {
      return content;
    }

    return (
      <Tooltip.Provider delayDuration={200}>
        <Tooltip.Root>
          <Tooltip.Trigger asChild>{content}</Tooltip.Trigger>
          <Tooltip.Portal>
            <Tooltip.Content
              className="z-50 max-w-xs rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-slate-200 shadow-xl animate-in fade-in-0 zoom-in-95"
              sideOffset={5}
            >
              {tooltip}
              <Tooltip.Arrow className="fill-slate-700" />
            </Tooltip.Content>
          </Tooltip.Portal>
        </Tooltip.Root>
      </Tooltip.Provider>
    );
  }
);

ColumnHeader.displayName = 'ColumnHeader';

export { ColumnHeader };
