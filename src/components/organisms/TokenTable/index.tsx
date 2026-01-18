'use client';

import * as React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { AnimatePresence } from 'framer-motion';
import { useVirtualizer } from '@tanstack/react-virtual';
import { RootState } from '@/store';
import { setSortConfig, updateTokenPrice } from '@/store/slices/tokensSlice';
import { openModal } from '@/store/slices/uiSlice';
import { TokenRow } from '@/components/molecules/TokenRow';
import { ColumnHeader } from '@/components/molecules/ColumnHeader';
import { TableSkeleton } from '@/components/atoms/Skeleton';
import { Token } from '@/lib/types';
import { cn } from '@/lib/utils';

interface TokenTableProps {
  className?: string;
}

const TokenTable: React.FC<TokenTableProps> = ({ className }) => {
  const dispatch = useDispatch();
  const { filteredTokens, sortConfig, isLoading, error } = useSelector(
    (state: RootState) => state.tokens
  );

  const tableRef = React.useRef<HTMLDivElement>(null);
  const [previousPrices, setPreviousPrices] = React.useState<Record<string, number>>({});

  // Memoized sorted tokens
  const sortedTokens = React.useMemo(() => {
    if (!sortConfig) return filteredTokens;

    return [...filteredTokens].sort((a, b) => {
      const aValue = a[sortConfig.key];
      const bValue = b[sortConfig.key];

      if (typeof aValue === 'number' && typeof bValue === 'number') {
        return sortConfig.direction === 'asc' ? aValue - bValue : bValue - aValue;
      }

      if (typeof aValue === 'string' && typeof bValue === 'string') {
        return sortConfig.direction === 'asc'
          ? aValue.localeCompare(bValue)
          : bValue.localeCompare(aValue);
      }

      return 0;
    });
  }, [filteredTokens, sortConfig]);

  // Virtual scrolling setup for performance
  const rowVirtualizer = useVirtualizer({
    count: sortedTokens.length,
    getScrollElement: () => tableRef.current,
    estimateSize: () => 72,
    overscan: 5,
  });

  const handleSort = React.useCallback(
    (key: string) => {
      const newDirection =
        sortConfig?.key === key && sortConfig.direction === 'asc' ? 'desc' : 'asc';
      dispatch(setSortConfig({ key: key as keyof Token, direction: newDirection }));
    },
    [sortConfig, dispatch]
  );

  const handleTokenClick = React.useCallback(
    (tokenId: string) => {
      dispatch(openModal(tokenId));
    },
    [dispatch]
  );

  // Track price changes for animations
  React.useEffect(() => {
    const newPrices: Record<string, number> = {};
    sortedTokens.forEach((token) => {
      newPrices[token.id] = token.price;
    });
    setPreviousPrices(newPrices);
  }, [sortedTokens]);

  // Column definitions
  const columns = React.useMemo(
    () => [
      {
        label: 'Token',
        accessor: 'symbol',
        sortable: true,
        tooltip: 'Token symbol and name',
      },
      {
        label: 'Price',
        accessor: 'price',
        sortable: true,
        tooltip: 'Current token price with 24h change',
      },
      {
        label: 'Volume 24h',
        accessor: 'volume24h',
        sortable: true,
        tooltip: 'Trading volume in the last 24 hours',
      },
      {
        label: 'Market Cap',
        accessor: 'marketCap',
        sortable: true,
        tooltip: 'Total market capitalization',
      },
      {
        label: 'Liquidity',
        accessor: 'liquidity',
        sortable: true,
        tooltip: 'Available liquidity',
      },
      {
        label: 'Holders',
        accessor: 'holders',
        sortable: true,
        tooltip: 'Number of token holders',
      },
      {
        label: 'Category',
        accessor: 'category',
        sortable: true,
      },
      {
        label: 'Chart',
        accessor: 'chartData',
        sortable: false,
        tooltip: '7-day price trend',
      },
    ],
    []
  );

  if (isLoading) {
    return (
      <div className={cn('rounded-lg border border-slate-800 bg-slate-900/50 p-6', className)}>
        <TableSkeleton rows={10} columns={8} />
      </div>
    );
  }

  if (error) {
    return (
      <div className={cn('rounded-lg border border-red-900/50 bg-red-950/20 p-6', className)}>
        <div className="flex flex-col items-center justify-center space-y-4 py-12">
          <svg
            className="h-12 w-12 text-red-500"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
          <p className="text-lg font-semibold text-red-400">Error loading tokens</p>
          <p className="text-sm text-slate-400">{error}</p>
        </div>
      </div>
    );
  }

  if (sortedTokens.length === 0) {
    return (
      <div className={cn('rounded-lg border border-slate-800 bg-slate-900/50 p-6', className)}>
        <div className="flex flex-col items-center justify-center space-y-4 py-12">
          <svg
            className="h-12 w-12 text-slate-600"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4"
            />
          </svg>
          <p className="text-lg font-semibold text-slate-400">No tokens found</p>
          <p className="text-sm text-slate-500">Try adjusting your filters</p>
        </div>
      </div>
    );
  }

  return (
    <div className={cn('rounded-lg border border-slate-800 bg-slate-900/50', className)}>
      <div
        ref={tableRef}
        className="max-h-[800px] overflow-auto scrollbar-thin scrollbar-track-slate-900 scrollbar-thumb-slate-700"
      >
        <table className="w-full border-collapse">
          <thead className="sticky top-0 z-10 bg-slate-900/95 backdrop-blur-sm">
            <tr className="border-b border-slate-800">
              {columns.map((column) => (
                <ColumnHeader
                  key={column.accessor}
                  label={column.label}
                  accessor={column.accessor}
                  sortable={column.sortable}
                  sortConfig={sortConfig}
                  onSort={handleSort}
                  tooltip={column.tooltip}
                />
              ))}
            </tr>
          </thead>
          <tbody className="relative">
            <AnimatePresence mode="popLayout">
              {rowVirtualizer.getVirtualItems().map((virtualRow) => {
                const token = sortedTokens[virtualRow.index];
                return (
                  <TokenRow
                    key={token.id}
                    token={token}
                    index={virtualRow.index}
                    onTokenClick={handleTokenClick}
                    previousPrice={previousPrices[token.id]}
                  />
                );
              })}
            </AnimatePresence>
          </tbody>
        </table>
      </div>

      {/* Table Footer with Stats */}
      <div className="border-t border-slate-800 bg-slate-900/50 px-6 py-3">
        <div className="flex items-center justify-between text-sm text-slate-400">
          <span>
            Showing {sortedTokens.length} {sortedTokens.length === 1 ? 'token' : 'tokens'}
          </span>
          {sortConfig && (
            <span className="text-blue-400">
              Sorted by {sortConfig.key} ({sortConfig.direction})
            </span>
          )}
        </div>
      </div>
    </div>
  );
};

export { TokenTable };
