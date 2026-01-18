export interface Token {
    id: string;
    symbol: string;
    name: string;
    price: number;
    priceChange24h: number;
    volume24h: number;
    marketCap: number;
    liquidity: number;
    holders: number;
    category: 'new' | 'final-stretch' | 'migrated';
    chartData: number[];
    createdAt: string;
  }
  
  export interface TableSortConfig {
    key: keyof Token;
    direction: 'asc' | 'desc';
  }
  
  export interface WebSocketMessage {
    type: 'price_update' | 'volume_update';
    tokenId: string;
    data: Partial<Token>;
  }
  