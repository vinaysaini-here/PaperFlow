import { create } from 'zustand';
import type { ThemeMode } from '../theme/themes';

type PaperFlowState = {
  themeMode: ThemeMode;
  setThemeMode: (mode: ThemeMode) => void;
};

export const usePaperFlowStore = create<PaperFlowState>(set => ({
  themeMode: 'light',
  setThemeMode: themeMode => set({ themeMode }),
}));
