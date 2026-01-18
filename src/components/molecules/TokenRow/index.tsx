'use client';

import * as React from 'react';
import { motion } from 'framer-motion';
import * as Popover from '@radix-ui/react-popover';
import { Token } from '@/lib/types';
import { PriceCell } from '@/components/atoms/PriceCell';
import { Badge } from '@/components/atoms/Badge';
import { cn, formatVolume } from '@/lib/utils';

interface TokenRowProps {
  token: Token;
  index: number;
  onTokenClick?: (tokenId: string) => void;
  previousPrice?: number;
}

const TokenRow = React.memo<TokenRowProps>(
  ({ token, index, onTokenClick, previousPrice }) => {
    const [isHovered, setIsHovered] = React.useState(false);

    const handleRowClick = () => {
      if (onTokenClick) {
        onTokenClick(token.id);
      }
    };

    const getCategoryBadge = () => {
      switch (token.category) {
        case 'new':
          return <Badge variant="new" size="sm">New</Badge>;
        case 'final-stretch':
          return <Badge variant="warning" size="sm">Final Stretch</Badge>;
        case 'migrated':
          return <Badge variant="migrated" size="sm">Migrated</Badge>;
        default:
          return null;
      }
    };

    return (
      <motion.tr
        layout
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        transition={{ duration: 0.2, delay: index * 0.02 }}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onClick={handleRowClick}
        className={cn(
          'group cursor-pointer border-b border-slate-800/50 transition-all duration-200',
          'hover:bg-slate-800/30 hover:border-slate-700',
          isHovered && 'shadow-lg shadow-slate-900/50'
        )}
      >
        {/* Token Name & Symbol */}
        <td className="px-4 py-3">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-purple-600 text-sm font-bold text-white">
              {token.symbol.slice(0, 2).toUpperCase()}
            </div>
            <div className="flex flex-col">
              <span className="font-semibold text-slate-100 group-hover:text-white transition-colors">
                {token.symbol}
              </span>
              <span className="text-xs text-slate-500">{token.name}</span>
            </div>
          </div>
        </td>

        {/* Price Cell */}
        <td className="px-4 py-3">
          <PriceCell
            price={token.price}
            priceChange24h={token.priceChange24h}
            previousPrice={previousPrice}
          />
        </td>

        {/* Volume */}
        <td className="px-4 py-3">
          <span className="font-mono text-sm text-slate-300">
            {formatVolume(token.volume24h)}
          </span>
        </td>

        {/* Market Cap with Popover */}
        <td className="px-4 py-3">
          <Popover.Root>
            <Popover.Trigger asChild>
              <button className="font-mono text-sm text-slate-300 hover:text-slate-100 transition-colors underline decoration-dotted underline-offset-4">
                {formatVolume(token.marketCap)}
              </button>
            </Popover.Trigger>
            <Popover.Portal>
              <Popover.Content
                className="z-50 w-72 rounded-lg border border-slate-700 bg-slate-900 p-4 shadow-xl animate-in fade-in-0 zoom-in-95"
                sideOffset={5}
              >
                <div className="space-y-3">
                  <h4 className="font-semibold text-slate-100">Market Details</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-slate-400">Market Cap:</span>
                      <span className="font-mono text-slate-100">{formatVolume(token.marketCap)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Liquidity:</span>
                      <span className="font-mono text-slate-100">{formatVolume(token.liquidity)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Holders:</span>
                      <span className="font-mono text-slate-100">{token.holders.toLocaleString()}</span>
                    </div>
                  </div>
                </div>
                <Popover.Arrow className="fill-slate-700" />
              </Popover.Content>
            </Popover.Portal>
          </Popover.Root>
        </td>

        {/* Liquidity */}
        <td className="px-4 py-3">
          <span className="font-mono text-sm text-slate-300">
            {formatVolume(token.liquidity)}
          </span>
        </td>

        {/* Holders */}
        <td className="px-4 py-3">
          <span className="font-mono text-sm text-slate-300">
            {token.holders.toLocaleString()}
          </span>
        </td>

        {/* Category Badge */}
        <td className="px-4 py-3">
          {getCategoryBadge()}
        </td>

        {/* Chart Preview (Placeholder) */}
        <td className="px-4 py-3">
          <div className="h-8 w-20">
            <svg viewBox="0 0 80 32" className="h-full w-full">
              <polyline
                fill="none"
                stroke={token.priceChange24h >= 0 ? '#10b981' : '#ef4444'}
                strokeWidth="2"
                points={token.chartData
                  .map((val, i) => `${(i / (token.chartData.length - 1)) * 80},${32 - (val / Math.max(...token.chartData)) * 32}`)
                  .join(' ')}
              />
            </svg>
          </div>
        </td>
      </motion.tr>
    );
  },
  (prevProps, nextProps) => {
    // Custom comparison for optimal re-rendering
    return (
      prevProps.token.id === nextProps.token.id &&
      prevProps.token.price === nextProps.token.price &&
      prevProps.token.priceChange24h === nextProps.token.priceChange24h &&
      prevProps.token.volume24h === nextProps.token.volume24h &&
      prevProps.previousPrice === nextProps.previousPrice
    );
  }
);

TokenRow.displayName = 'TokenRow';

export { TokenRow };
