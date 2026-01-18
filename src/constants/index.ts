import { Token } from '@/lib/types';

// Mock token data for development
export const MOCK_TOKENS: Token[] = [
  {
    id: '1',
    symbol: 'PEPE',
    name: 'Pepe Token',
    price: 0.00000123,
    priceChange24h: 45.23,
    volume24h: 12500000,
    marketCap: 450000000,
    liquidity: 8500000,
    holders: 125000,
    category: 'new',
    chartData: [0.8, 1.2, 0.9, 1.5, 1.3, 1.8, 2.1],
    createdAt: '2024-01-15T10:30:00Z',
  },
  {
    id: '2',
    symbol: 'SHIB',
    name: 'Shiba Inu',
    price: 0.00000876,
    priceChange24h: -12.45,
    volume24h: 35000000,
    marketCap: 5200000000,
    liquidity: 25000000,
    holders: 1250000,
    category: 'migrated',
    chartData: [2.5, 2.3, 2.1, 1.9, 2.0, 1.8, 1.6],
    createdAt: '2023-08-20T14:20:00Z',
  },
  {
    id: '3',
    symbol: 'BONK',
    name: 'Bonk Coin',
    price: 0.00000345,
    priceChange24h: 23.67,
    volume24h: 8900000,
    marketCap: 234000000,
    liquidity: 4500000,
    holders: 78000,
    category: 'final-stretch',
    chartData: [1.0, 1.1, 1.3, 1.2, 1.5, 1.7, 1.9],
    createdAt: '2024-01-10T08:15:00Z',
  },
  {
    id: '4',
    symbol: 'DOGE',
    name: 'Dogecoin',
    price: 0.085432,
    priceChange24h: 8.34,
    volume24h: 125000000,
    marketCap: 12000000000,
    liquidity: 75000000,
    holders: 5600000,
    category: 'migrated',
    chartData: [1.5, 1.6, 1.55, 1.7, 1.65, 1.8, 1.9],
    createdAt: '2021-05-12T09:00:00Z',
  },
  {
    id: '5',
    symbol: 'FLOKI',
    name: 'Floki Inu',
    price: 0.00002567,
    priceChange24h: -5.89,
    volume24h: 6700000,
    marketCap: 245000000,
    liquidity: 3200000,
    holders: 92000,
    category: 'new',
    chartData: [2.0, 1.9, 1.8, 1.7, 1.75, 1.6, 1.5],
    createdAt: '2024-01-18T12:45:00Z',
  },
];

// Table configuration
export const TABLE_CONFIG = {
  ROWS_PER_PAGE: 50,
  VIRTUAL_SCROLL_OVERSCAN: 5,
  ANIMATION_DURATION: 300,
  FLASH_DURATION: 500,
} as const;

// WebSocket configuration
export const WEBSOCKET_CONFIG = {
  URL: process.env.NEXT_PUBLIC_WS_URL || 'ws://localhost:3001',
  RECONNECT_INTERVAL: 5000,
  RECONNECT_ATTEMPTS: 10,
  UPDATE_INTERVAL: 2000,
} as const;

// API endpoints
export const API_ENDPOINTS = {
  TOKENS: '/api/tokens',
  TOKEN_DETAIL: (id: string) => `/api/tokens/${id}`,
  PRICE_UPDATES: '/api/prices',
} as const;

// Color schemes
export const COLORS = {
  POSITIVE: {
    text: 'text-green-400',
    bg: 'bg-green-500/10',
    border: 'border-green-500/20',
    stroke: '#10b981',
  },
  NEGATIVE: {
    text: 'text-red-400',
    bg: 'bg-red-500/10',
    border: 'border-red-500/20',
    stroke: '#ef4444',
  },
  NEUTRAL: {
    text: 'text-slate-400',
    bg: 'bg-slate-800',
    border: 'border-slate-700',
    stroke: '#64748b',
  },
} as const;

// Responsive breakpoints
export const BREAKPOINTS = {
  xs: 320,
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280,
  '2xl': 1536,
} as const;
