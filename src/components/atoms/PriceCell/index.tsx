'use client';

import * as React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import * as Tooltip from '@radix-ui/react-tooltip';
import { cn, formatPrice, formatPercentage } from '@/lib/utils';

interface PriceCellProps {
  price: number;
  priceChange24h: number;
  previousPrice?: number;
  showTooltip?: boolean;
  className?: string;
}

const PriceCell = React.memo<PriceCellProps>(
  ({ price, priceChange24h, previousPrice, showTooltip = true, className }) => {
    const [flashColor, setFlashColor] = React.useState<'green' | 'red' | null>(null);
    const isPositive = priceChange24h >= 0;
    const priceIncreased = previousPrice ? price > previousPrice : false;
    const priceDecreased = previousPrice ? price < previousPrice : false;

    // Flash effect when price changes
    React.useEffect(() => {
      if (previousPrice && previousPrice !== price) {
        setFlashColor(priceIncreased ? 'green' : 'red');
        const timer = setTimeout(() => setFlashColor(null), 500);
        return () => clearTimeout(timer);
      }
    }, [price, previousPrice, priceIncreased]);

    const backgroundColors = {
      green: 'bg-green-500/20',
      red: 'bg-red-500/20',
      null: isPositive ? 'bg-green-500/5' : 'bg-red-500/5',
    };

    const textColors = {
      positive: 'text-green-400',
      negative: 'text-red-400',
    };

    const content = (
      <motion.div
        animate={{
          backgroundColor: flashColor
            ? flashColor === 'green'
              ? 'rgba(34, 197, 94, 0.2)'
              : 'rgba(239, 68, 68, 0.2)'
            : 'transparent',
        }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className={cn(
          'rounded-md px-3 py-2 transition-all duration-300',
          backgroundColors[flashColor || 'null'],
          className
        )}
      >
        <div className="flex flex-col gap-0.5">
          <motion.span
            key={price}
            initial={{ scale: 1 }}
            animate={{ scale: flashColor ? [1, 1.05, 1] : 1 }}
            transition={{ duration: 0.3 }}
            className="font-mono text-sm font-medium text-slate-100"
          >
            {formatPrice(price)}
          </motion.span>
          
          <AnimatePresence mode="wait">
            <motion.span
              key={priceChange24h}
              initial={{ opacity: 0, y: -5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 5 }}
              transition={{ duration: 0.2 }}
              className={cn(
                'text-xs font-medium',
                isPositive ? textColors.positive : textColors.negative
              )}
            >
              {formatPercentage(priceChange24h)}
            </motion.span>
          </AnimatePresence>
        </div>
      </motion.div>
    );

    if (!showTooltip) {
      return content;
    }

    return (
      <Tooltip.Provider delayDuration={200}>
        <Tooltip.Root>
          <Tooltip.Trigger asChild>{content}</Tooltip.Trigger>
          <Tooltip.Portal>
            <Tooltip.Content
              className="z-50 overflow-hidden rounded-lg border border-slate-800 bg-slate-900 px-3 py-2 text-sm shadow-lg animate-in fade-in-0 zoom-in-95"
              sideOffset={5}
            >
              <div className="space-y-1">
                <p className="text-xs text-slate-400">24h Change</p>
                <p className={cn('text-sm font-semibold', isPositive ? 'text-green-400' : 'text-red-400')}>
                  {formatPercentage(priceChange24h)}
                </p>
                {previousPrice && (
                  <p className="text-xs text-slate-500">
                    Previous: {formatPrice(previousPrice)}
                  </p>
                )}
              </div>
              <Tooltip.Arrow className="fill-slate-800" />
            </Tooltip.Content>
          </Tooltip.Portal>
        </Tooltip.Root>
      </Tooltip.Provider>
    );
  }
);

PriceCell.displayName = 'PriceCell';

export { PriceCell };
