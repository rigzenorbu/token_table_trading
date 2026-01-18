'use client';

import * as React from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface PriceChartProps {
  data: number[];
  width?: number;
  height?: number;
  color?: string;
  showGradient?: boolean;
  className?: string;
}

const PriceChart = React.memo<PriceChartProps>(
  ({ data, width = 120, height = 40, color, showGradient = true, className }) => {
    const [isHovered, setIsHovered] = React.useState(false);

    // Calculate min and max for normalization
    const min = Math.min(...data);
    const max = Math.max(...data);
    const range = max - min || 1;

    // Generate SVG path
    const points = data.map((value, index) => {
      const x = (index / (data.length - 1)) * width;
      const y = height - ((value - min) / range) * height;
      return { x, y };
    });

    const pathData = points.map((point, i) => 
      `${i === 0 ? 'M' : 'L'} ${point.x} ${point.y}`
    ).join(' ');

    const areaPathData = `${pathData} L ${width} ${height} L 0 ${height} Z`;

    // Determine color based on trend
    const trend = data[data.length - 1] - data[0];
    const strokeColor = color || (trend >= 0 ? '#10b981' : '#ef4444');
    const gradientId = `gradient-${Math.random().toString(36).substr(2, 9)}`;

    return (
      <div
        className={cn('relative', className)}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <svg
          width={width}
          height={height}
          viewBox={`0 0 ${width} ${height}`}
          className="overflow-visible"
        >
          <defs>
            {showGradient && (
              <linearGradient id={gradientId} x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor={strokeColor} stopOpacity="0.3" />
                <stop offset="100%" stopColor={strokeColor} stopOpacity="0" />
              </linearGradient>
            )}
          </defs>

          {/* Gradient fill area */}
          {showGradient && (
            <motion.path
              d={areaPathData}
              fill={`url(#${gradientId})`}
              initial={{ opacity: 0 }}
              animate={{ opacity: isHovered ? 0.6 : 0.3 }}
              transition={{ duration: 0.2 }}
            />
          )}

          {/* Main line */}
          <motion.path
            d={pathData}
            fill="none"
            stroke={strokeColor}
            strokeWidth={isHovered ? 2.5 : 2}
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.8, ease: 'easeInOut' }}
          />

          {/* Hover point indicator */}
          {isHovered && (
            <motion.circle
              cx={points[points.length - 1].x}
              cy={points[points.length - 1].y}
              r={3}
              fill={strokeColor}
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.2 }}
            />
          )}
        </svg>

        {/* Tooltip on hover */}
        {isHovered && (
          <motion.div
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            className="absolute -top-8 left-1/2 -translate-x-1/2 rounded bg-slate-900 px-2 py-1 text-xs font-medium text-white shadow-lg border border-slate-700"
          >
            {trend >= 0 ? '+' : ''}{((trend / data[0]) * 100).toFixed(2)}%
          </motion.div>
        )}
      </div>
    );
  },
  (prevProps, nextProps) => {
    // Only re-render if data actually changes
    return JSON.stringify(prevProps.data) === JSON.stringify(nextProps.data);
  }
);

PriceChart.displayName = 'PriceChart';

export { PriceChart };
