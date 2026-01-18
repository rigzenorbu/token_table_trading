'use client';

import * as React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import * as Dialog from '@radix-ui/react-dialog';
import { RootState } from '@/store';
import { closeModal } from '@/store/slices/uiSlice';
import { Button } from '@/components/atoms/Button';
import { Badge } from '@/components/atoms/Badge';
import { formatPrice, formatVolume, formatPercentage } from '@/lib/utils';

export const TokenModal: React.FC = () => {
  const dispatch = useDispatch();
  const { isModalOpen, selectedTokenId } = useSelector((state: RootState) => state.ui);
  const { tokens } = useSelector((state: RootState) => state.tokens);

  const selectedToken = tokens.find((t) => t.id === selectedTokenId);

  if (!selectedToken) return null;

  return (
    <Dialog.Root open={isModalOpen} onOpenChange={(open) => !open && dispatch(closeModal())}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 animate-in fade-in-0" />
        <Dialog.Content className="fixed left-[50%] top-[50%] z-50 max-h-[85vh] w-[90vw] max-w-[600px] translate-x-[-50%] translate-y-[-50%] rounded-lg border border-slate-800 bg-slate-900 p-6 shadow-xl animate-in fade-in-0 zoom-in-95">
          <Dialog.Title className="text-2xl font-bold text-white">
            {selectedToken.symbol}
          </Dialog.Title>
          <Dialog.Description className="mt-2 text-sm text-slate-400">
            {selectedToken.name}
          </Dialog.Description>

          <div className="mt-6 space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-slate-400">Price</p>
                <p className="text-xl font-bold text-white">{formatPrice(selectedToken.price)}</p>
                <p className={selectedToken.priceChange24h >= 0 ? 'text-green-400' : 'text-red-400'}>
                  {formatPercentage(selectedToken.priceChange24h)}
                </p>
              </div>
              <div>
                <p className="text-sm text-slate-400">Volume 24h</p>
                <p className="text-xl font-bold text-white">{formatVolume(selectedToken.volume24h)}</p>
              </div>
              <div>
                <p className="text-sm text-slate-400">Market Cap</p>
                <p className="text-xl font-bold text-white">{formatVolume(selectedToken.marketCap)}</p>
              </div>
              <div>
                <p className="text-sm text-slate-400">Liquidity</p>
                <p className="text-xl font-bold text-white">{formatVolume(selectedToken.liquidity)}</p>
              </div>
              <div>
                <p className="text-sm text-slate-400">Holders</p>
                <p className="text-xl font-bold text-white">{selectedToken.holders.toLocaleString()}</p>
              </div>
              <div>
                <p className="text-sm text-slate-400">Category</p>
                <Badge variant="primary">{selectedToken.category}</Badge>
              </div>
            </div>
          </div>

          <div className="mt-6 flex justify-end gap-3">
            <Button variant="outline" onClick={() => dispatch(closeModal())}>
              Close
            </Button>
            <Button variant="primary">Trade Now</Button>
          </div>

          <Dialog.Close asChild>
            <button
              className="absolute right-4 top-4 rounded-sm opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-offset-2"
              aria-label="Close"
            >
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </Dialog.Close>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
};
