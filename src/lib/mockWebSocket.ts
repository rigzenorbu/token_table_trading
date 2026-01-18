import { Token } from './types';

export class MockWebSocket {
  private intervalId: NodeJS.Timeout | null = null;
  private tokens: Token[] = [];
  private updateInterval: number;

  constructor(tokens: Token[], updateInterval: number = 2000) {
    this.tokens = tokens;
    this.updateInterval = updateInterval;
  }

  start(callback: (message: any) => void) {
    this.intervalId = setInterval(() => {
      // Randomly select a token to update
      const randomToken = this.tokens[Math.floor(Math.random() * this.tokens.length)];
      
      if (randomToken) {
        // Generate realistic price change (-2% to +2%)
        const priceChangePercent = (Math.random() - 0.5) * 0.04;
        const newPrice = randomToken.price * (1 + priceChangePercent);
        const newPriceChange24h = randomToken.priceChange24h + priceChangePercent * 100;

        const message = {
          type: 'price_update',
          tokenId: randomToken.id,
          price: newPrice,
          priceChange24h: newPriceChange24h,
          timestamp: Date.now(),
        };

        callback(message);
      }
    }, this.updateInterval);
  }

  stop() {
    if (this.intervalId) {
      clearInterval(this.intervalId);
      this.intervalId = null;
    }
  }
}

// Helper function to generate mock price updates
export const generateMockPriceUpdate = (tokenId: string, currentPrice: number) => {
  const priceChangePercent = (Math.random() - 0.5) * 0.04; // -2% to +2%
  const newPrice = currentPrice * (1 + priceChangePercent);

  return {
    type: 'price_update' as const,
    tokenId,
    price: parseFloat(newPrice.toFixed(6)),
    priceChange24h: parseFloat((priceChangePercent * 100).toFixed(2)),
    timestamp: Date.now(),
  };
};
