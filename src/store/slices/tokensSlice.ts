import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Token, TableSortConfig } from '@/lib/types';

interface TokensState {
  tokens: Token[];
  filteredTokens: Token[];
  sortConfig: TableSortConfig | null;
  activeTab: 'new' | 'final-stretch' | 'migrated';
  isLoading: boolean;
  error: string | null;
}

const initialState: TokensState = {
  tokens: [],
  filteredTokens: [],
  sortConfig: null,
  activeTab: 'new',
  isLoading: false,
  error: null,
};

const tokensSlice = createSlice({
  name: 'tokens',
  initialState,
  reducers: {
    setTokens: (state, action: PayloadAction<Token[]>) => {
      state.tokens = action.payload;
      state.filteredTokens = action.payload.filter(
        (t) => t.category === state.activeTab
      );
    },
    updateTokenPrice: (state, action: PayloadAction<{ id: string; price: number; priceChange24h: number }>) => {
      const token = state.tokens.find((t) => t.id === action.payload.id);
      if (token) {
        token.price = action.payload.price;
        token.priceChange24h = action.payload.priceChange24h;
      }
    },
    setSortConfig: (state, action: PayloadAction<TableSortConfig>) => {
      state.sortConfig = action.payload;
    },
    setActiveTab: (state, action: PayloadAction<'new' | 'final-stretch' | 'migrated'>) => {
      state.activeTab = action.payload;
      state.filteredTokens = state.tokens.filter(
        (t) => t.category === action.payload
      );
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload;
    },
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
    },
  },
});

export const {
  setTokens,
  updateTokenPrice,
  setSortConfig,
  setActiveTab,
  setLoading,
  setError,
} = tokensSlice.actions;

export default tokensSlice.reducer;
