'use client';

import * as React from 'react';
import { useQuery } from '@tanstack/react-query';
import { useDispatch } from 'react-redux';
import { setTokens, setLoading, setError } from '@/store/slices/tokensSlice';
import { TokenTable } from '@/components/organisms/TokenTable';
import { TableTabs } from '@/components/organisms/TableTabs';
import { TableFilters } from '@/components/organisms/TableFilters';
import { TokenModal } from '@/components/organisms/TokenModal'; // ✅ Import at top
import { MOCK_TOKENS, WEBSOCKET_CONFIG } from '@/constants';
import { MockWebSocket } from '@/lib/mockWebSocket';
import { Token } from '@/lib/types';

// Mock API call
const fetchTokens = async (): Promise<Token[]> => {
  await new Promise((resolve) => setTimeout(resolve, 1000));
  return MOCK_TOKENS;
};

export default function Home() {
  const dispatch = useDispatch();
  const mockWsRef = React.useRef<MockWebSocket | null>(null);

  const { data: tokens, isLoading, error } = useQuery({
    queryKey: ['tokens'],
    queryFn: fetchTokens,
    staleTime: 60 * 1000,
    refetchInterval: 30 * 1000,
  });

  React.useEffect(() => {
    if (tokens && tokens.length > 0) {
      dispatch(setTokens(tokens));

      mockWsRef.current = new MockWebSocket(tokens, WEBSOCKET_CONFIG.UPDATE_INTERVAL);
      
      mockWsRef.current.start((message) => {
        if (message.type === 'price_update') {
          dispatch({
            type: 'tokens/updateTokenPrice',
            payload: {
              id: message.tokenId,
              price: message.price,
              priceChange24h: message.priceChange24h,
            },
          });
        }
      });
    }

    return () => {
      mockWsRef.current?.stop();
    };
  }, [tokens, dispatch]);

  React.useEffect(() => {
    dispatch(setLoading(isLoading));
  }, [isLoading, dispatch]);

  React.useEffect(() => {
    if (error) {
      dispatch(setError((error as Error).message));
    }
  }, [error, dispatch]);

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
      {/* Header */}
      <header className="border-b border-slate-800 bg-slate-900/50 backdrop-blur-sm sticky top-0 z-20">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-white">
                Token Trading Table
              </h1>
              <p className="mt-1 text-sm text-slate-400">
                Real-time token discovery and trading dashboard
              </p>
            </div>
            
            <div className="flex items-center gap-2">
              <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
              <span className="text-sm text-slate-400">Live</span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-8">
        <div className="space-y-6">
          <TableTabs />
          <TableFilters />
          <TokenTable />
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t border-slate-800 bg-slate-900/30 py-6 mt-12">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-slate-500">
              © 2026 Token Trading Table. Built with Next.js 14 & TypeScript.
            </p>
            <div className="flex items-center gap-4 text-sm text-slate-500">
              <a href="#" className="hover:text-slate-300 transition-colors">
                Documentation
              </a>
              <a href="#" className="hover:text-slate-300 transition-colors">
                API
              </a>
              <a href="#" className="hover:text-slate-300 transition-colors">
                GitHub
              </a>
            </div>
          </div>
        </div>
      </footer>

      {/* Modal - Place INSIDE return, before closing </main> */}
      <TokenModal />
    </main>
  );
}
