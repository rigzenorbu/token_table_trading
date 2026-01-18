'use client';

import * as React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import * as Popover from '@radix-ui/react-popover';
import { Button } from '@/components/atoms/Button';
import { Badge } from '@/components/atoms/Badge';
import { cn } from '@/lib/utils';

interface FilterOption {
  label: string;
  value: string;
  count?: number;
}

interface TableFiltersProps {
  onFilterChange?: (filters: Record<string, any>) => void;
  className?: string;
}

const TableFilters: React.FC<TableFiltersProps> = ({ onFilterChange, className }) => {
  const [activeFilters, setActiveFilters] = React.useState<Record<string, string[]>>({});
  const [searchQuery, setSearchQuery] = React.useState('');
  const [priceRange, setPriceRange] = React.useState<[number, number]>([0, 1000]);
  const [volumeMin, setVolumeMin] = React.useState<number>(0);

  const categoryOptions: FilterOption[] = [
    { label: 'New Pairs', value: 'new', count: 45 },
    { label: 'Final Stretch', value: 'final-stretch', count: 23 },
    { label: 'Migrated', value: 'migrated', count: 67 },
  ];

  const handleFilterToggle = (filterType: string, value: string) => {
    setActiveFilters((prev) => {
      const currentValues = prev[filterType] || [];
      const newValues = currentValues.includes(value)
        ? currentValues.filter((v) => v !== value)
        : [...currentValues, value];

      const updated = { ...prev, [filterType]: newValues };
      
      if (onFilterChange) {
        onFilterChange(updated);
      }
      
      return updated;
    });
  };

  const clearAllFilters = () => {
    setActiveFilters({});
    setSearchQuery('');
    setPriceRange([0, 1000]);
    setVolumeMin(0);
    if (onFilterChange) {
      onFilterChange({});
    }
  };

  const activeFilterCount = React.useMemo(() => {
    return Object.values(activeFilters).flat().length;
  }, [activeFilters]);

  return (
    <div className={cn('flex flex-wrap items-center gap-3', className)}>
      {/* Search Input */}
      <div className="relative flex-1 min-w-[240px]">
        <svg
          className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
          />
        </svg>
        <input
          type="text"
          placeholder="Search tokens..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full rounded-lg border border-slate-700 bg-slate-900 py-2 pl-10 pr-4 text-sm text-slate-100 placeholder-slate-500 transition-colors focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
        />
      </div>

      {/* Category Filter */}
      <Popover.Root>
        <Popover.Trigger asChild>
          <Button variant="outline" size="default" className="gap-2">
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z"
              />
            </svg>
            Category
            {activeFilters.category?.length > 0 && (
              <Badge variant="secondary" size="sm">
                {activeFilters.category.length}
              </Badge>
            )}
          </Button>
        </Popover.Trigger>
        <Popover.Portal>
          <Popover.Content
            className="z-50 w-72 rounded-lg border border-slate-700 bg-slate-900 p-4 shadow-xl animate-in fade-in-0 zoom-in-95"
            sideOffset={5}
          >
            <div className="space-y-3">
              <h4 className="text-sm font-semibold text-slate-100">Filter by Category</h4>
              <div className="space-y-2">
                {categoryOptions.map((option) => (
                  <label
                    key={option.value}
                    className="flex cursor-pointer items-center justify-between rounded-md p-2 transition-colors hover:bg-slate-800"
                  >
                    <div className="flex items-center gap-3">
                      <input
                        type="checkbox"
                        checked={activeFilters.category?.includes(option.value) || false}
                        onChange={() => handleFilterToggle('category', option.value)}
                        className="h-4 w-4 rounded border-slate-600 bg-slate-800 text-blue-500 focus:ring-2 focus:ring-blue-500/20"
                      />
                      <span className="text-sm text-slate-300">{option.label}</span>
                    </div>
                    {option.count && (
                      <span className="text-xs text-slate-500">{option.count}</span>
                    )}
                  </label>
                ))}
              </div>
            </div>
            <Popover.Arrow className="fill-slate-700" />
          </Popover.Content>
        </Popover.Portal>
      </Popover.Root>

      {/* Price Range Filter */}
      <Popover.Root>
        <Popover.Trigger asChild>
          <Button variant="outline" size="default" className="gap-2">
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            Price Range
          </Button>
        </Popover.Trigger>
        <Popover.Portal>
          <Popover.Content
            className="z-50 w-80 rounded-lg border border-slate-700 bg-slate-900 p-4 shadow-xl animate-in fade-in-0 zoom-in-95"
            sideOffset={5}
          >
            <div className="space-y-4">
              <h4 className="text-sm font-semibold text-slate-100">Price Range</h4>
              <div className="flex items-center gap-3">
                <input
                  type="number"
                  placeholder="Min"
                  value={priceRange[0]}
                  onChange={(e) => setPriceRange([Number(e.target.value), priceRange[1]])}
                  className="w-full rounded border border-slate-700 bg-slate-800 px-3 py-2 text-sm text-slate-100 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                />
                <span className="text-slate-500">—</span>
                <input
                  type="number"
                  placeholder="Max"
                  value={priceRange[1]}
                  onChange={(e) => setPriceRange([priceRange[0], Number(e.target.value)])}
                  className="w-full rounded border border-slate-700 bg-slate-800 px-3 py-2 text-sm text-slate-100 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                />
              </div>
            </div>
            <Popover.Arrow className="fill-slate-700" />
          </Popover.Content>
        </Popover.Portal>
      </Popover.Root>

      {/* Clear Filters */}
      <AnimatePresence>
        {activeFilterCount > 0 && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
          >
            <Button variant="ghost" size="sm" onClick={clearAllFilters} className="gap-2">
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
              Clear ({activeFilterCount})
            </Button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export { TableFilters };
