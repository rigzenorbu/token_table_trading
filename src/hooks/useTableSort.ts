'use client';

import { useState, useMemo, useCallback } from 'react';

export interface SortConfig<T> {
  key: keyof T;
  direction: 'asc' | 'desc';
}

interface UseTableSortOptions<T> {
  initialSortKey?: keyof T;
  initialDirection?: 'asc' | 'desc';
}

export const useTableSort = <T extends Record<string, any>>(
  data: T[],
  options: UseTableSortOptions<T> = {}
) => {
  const { initialSortKey, initialDirection = 'asc' } = options;

  const [sortConfig, setSortConfig] = useState<SortConfig<T> | null>(
    initialSortKey
      ? { key: initialSortKey, direction: initialDirection }
      : null
  );

  // Memoized sorted data
  const sortedData = useMemo(() => {
    if (!sortConfig) return data;

    const sorted = [...data].sort((a, b) => {
      const aValue = a[sortConfig.key];
      const bValue = b[sortConfig.key];

      // Handle null/undefined values
      if (aValue == null) return 1;
      if (bValue == null) return -1;

      // Number comparison
      if (typeof aValue === 'number' && typeof bValue === 'number') {
        return sortConfig.direction === 'asc' 
          ? aValue - bValue 
          : bValue - aValue;
      }

      // String comparison
      if (typeof aValue === 'string' && typeof bValue === 'string') {
        return sortConfig.direction === 'asc'
          ? aValue.localeCompare(bValue)
          : bValue.localeCompare(aValue);
      }

      // Date comparison
      if (aValue instanceof Date && bValue instanceof Date) {
        return sortConfig.direction === 'asc'
          ? aValue.getTime() - bValue.getTime()
          : bValue.getTime() - aValue.getTime();
      }

      // Boolean comparison
      if (typeof aValue === 'boolean' && typeof bValue === 'boolean') {
        return sortConfig.direction === 'asc'
          ? Number(aValue) - Number(bValue)
          : Number(bValue) - Number(aValue);
      }

      return 0;
    });

    return sorted;
  }, [data, sortConfig]);

  // Toggle sort with useCallback to prevent unnecessary re-renders
  const requestSort = useCallback((key: keyof T) => {
    setSortConfig((prevConfig) => {
      // If clicking the same column, toggle direction
      if (prevConfig?.key === key) {
        return {
          key,
          direction: prevConfig.direction === 'asc' ? 'desc' : 'asc',
        };
      }
      
      // If clicking a new column, default to ascending
      return { key, direction: 'asc' };
    });
  }, []);

  // Reset sort
  const resetSort = useCallback(() => {
    setSortConfig(null);
  }, []);

  // Get sort direction for a specific column
  const getSortDirection = useCallback(
    (key: keyof T): 'asc' | 'desc' | null => {
      if (sortConfig?.key === key) {
        return sortConfig.direction;
      }
      return null;
    },
    [sortConfig]
  );

  // Check if a column is currently sorted
  const isSorted = useCallback(
    (key: keyof T): boolean => {
      return sortConfig?.key === key;
    },
    [sortConfig]
  );

  return {
    sortedData,
    sortConfig,
    requestSort,
    resetSort,
    getSortDirection,
    isSorted,
  };
};
