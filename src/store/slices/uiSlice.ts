import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface UiState {
  isModalOpen: boolean;
  selectedTokenId: string | null;
  theme: 'dark' | 'light';
}

const initialState: UiState = {
  isModalOpen: false,
  selectedTokenId: null,
  theme: 'dark',
};

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    openModal: (state, action: PayloadAction<string>) => {
      state.isModalOpen = true;
      state.selectedTokenId = action.payload;
    },
    closeModal: (state) => {
      state.isModalOpen = false;
      state.selectedTokenId = null;
    },
    toggleTheme: (state) => {
      state.theme = state.theme === 'dark' ? 'light' : 'dark';
    },
  },
});

export const { openModal, closeModal, toggleTheme } = uiSlice.actions;
export default uiSlice.reducer;
