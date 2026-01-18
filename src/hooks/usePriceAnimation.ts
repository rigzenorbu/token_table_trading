'use client';

import { useState, useEffect, useRef, useCallback } from 'react';

type PriceChangeType = 'increase' | 'decrease' | null;

interface UsePriceAnimationOptions {
  flashDuration?: number;
  animationDuration?: number;
}

export const usePriceAnimation = (
  currentPrice: number,
  options: UsePriceAnimationOptions = {}
) => {
  const { flashDuration = 500, animationDuration = 300 } = options;

  const [previousPrice, setPreviousPrice] = useState<number>(currentPrice);
  const [priceChange, setPriceChange] = useState<PriceChangeType>(null);
  const [isAnimating, setIsAnimating] = useState(false);
  
  const flashTimeoutRef = useRef<NodeJS.Timeout>();
  const animationTimeoutRef = useRef<NodeJS.Timeout>();

  useEffect(() => {
    if (currentPrice !== previousPrice) {
      // Determine price change direction
      const change: PriceChangeType = 
        currentPrice > previousPrice ? 'increase' : 'decrease';
      
      setPriceChange(change);
      setIsAnimating(true);

      // Clear existing timeouts
      if (flashTimeoutRef.current) clearTimeout(flashTimeoutRef.current);
      if (animationTimeoutRef.current) clearTimeout(animationTimeoutRef.current);

      // Reset flash effect after duration
      flashTimeoutRef.current = setTimeout(() => {
        setPriceChange(null);
      }, flashDuration);

      // Reset animation state
      animationTimeoutRef.current = setTimeout(() => {
        setIsAnimating(false);
      }, animationDuration);

      // Update previous price
      setPreviousPrice(currentPrice);
    }

    return () => {
      if (flashTimeoutRef.current) clearTimeout(flashTimeoutRef.current);
      if (animationTimeoutRef.current) clearTimeout(animationTimeoutRef.current);
    };
  }, [currentPrice, previousPrice, flashDuration, animationDuration]);

  const getFlashColor = useCallback(() => {
    switch (priceChange) {
      case 'increase':
        return 'bg-green-500/20';
      case 'decrease':
        return 'bg-red-500/20';
      default:
        return '';
    }
  }, [priceChange]);

  const getTextColor = useCallback(() => {
    switch (priceChange) {
      case 'increase':
        return 'text-green-400';
      case 'decrease':
        return 'text-red-400';
      default:
        return 'text-slate-100';
    }
  }, [priceChange]);

  const getAnimationScale = useCallback(() => {
    return isAnimating ? 1.05 : 1;
  }, [isAnimating]);

  return {
    priceChange,
    isAnimating,
    previousPrice,
    getFlashColor,
    getTextColor,
    getAnimationScale,
  };
};
