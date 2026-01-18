'use client';

import * as React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { motion } from 'framer-motion';
import { RootState } from '@/store';
import { setActiveTab } from '@/store/slices/tokensSlice';
import { cn } from '@/lib/utils';
import { Badge } from '@/components/atoms/Badge';

interface Tab {
  id: 'new' | 'final-stretch' | 'migrated';
  label: string;
  icon: React.ReactNode;
  count?: number;
}

interface TableTabsProps {
  className?: string;
}

const TableTabs: React.FC<TableTabsProps> = ({ className }) => {
  const dispatch = useDispatch();
  const { activeTab, tokens } = useSelector((state: RootState) => state.tokens);
  const tabRefs = React.useRef<Record<string, HTMLButtonElement | null>>({});

  const tabs: Tab[] = React.useMemo(
    () => [
      {
        id: 'new',
        label: 'New Pairs',
        icon: (
          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M13 10V3L4 14h7v7l9-11h-7z"
            />
          </svg>
        ),
        count: tokens.filter((t) => t.category === 'new').length,
      },
      {
        id: 'final-stretch',
        label: 'Final Stretch',
        icon: (
          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
        ),
        count: tokens.filter((t) => t.category === 'final-stretch').length,
      },
      {
        id: 'migrated',
        label: 'Migrated',
        icon: (
          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
        ),
        count: tokens.filter((t) => t.category === 'migrated').length,
      },
    ],
    [tokens]
  );

  const handleTabClick = (tabId: 'new' | 'final-stretch' | 'migrated') => {
    dispatch(setActiveTab(tabId));
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, index: number) => {
    let newIndex = index;

    switch (e.key) {
      case 'ArrowRight':
        e.preventDefault();
        newIndex = (index + 1) % tabs.length;
        break;
      case 'ArrowLeft':
        e.preventDefault();
        newIndex = (index - 1 + tabs.length) % tabs.length;
        break;
      case 'Home':
        e.preventDefault();
        newIndex = 0;
        break;
      case 'End':
        e.preventDefault();
        newIndex = tabs.length - 1;
        break;
      default:
        return;
    }

    const nextTab = tabs[newIndex];
    tabRefs.current[nextTab.id]?.focus();
    dispatch(setActiveTab(nextTab.id));
  };

  return (
    <div className={cn('border-b border-slate-800', className)} role="tablist" aria-orientation="horizontal">
      <div className="flex gap-1">
        {tabs.map((tab, index) => {
          const isActive = activeTab === tab.id;

          return (
            <button
              key={tab.id}
              ref={(el) => (tabRefs.current[tab.id] = el)}
              role="tab"
              aria-selected={isActive}
              aria-controls={`tabpanel-${tab.id}`}
              tabIndex={isActive ? 0 : -1}
              onClick={() => handleTabClick(tab.id)}
              onKeyDown={(e) => handleKeyDown(e, index)}
              className={cn(
                'relative flex items-center gap-2 px-6 py-3 text-sm font-medium transition-all duration-200',
                'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900',
                isActive
                  ? 'text-blue-400'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
              )}
            >
              {/* Active Indicator */}
              {isActive && (
                <motion.div
                  layoutId="activeTab"
                  className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-500"
                  transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
                />
              )}

              {/* Icon */}
              <span className={cn('transition-transform', isActive && 'scale-110')}>
                {tab.icon}
              </span>

              {/* Label */}
              <span>{tab.label}</span>

              {/* Count Badge */}
              {tab.count !== undefined && tab.count > 0 && (
                <Badge
                  variant={isActive ? 'primary' : 'secondary'}
                  size="sm"
                  className="transition-all"
                >
                  {tab.count}
                </Badge>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};

export { TableTabs };
