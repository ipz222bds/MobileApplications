import { create } from 'zustand';

interface GameState {
  totalScore: number;
  tapCount: number;
  doubleTapCount: number;
  hasLongPressed: boolean;
  hasDragged: boolean;
  swipeRightDone: boolean;
  swipeLeftDone: boolean;
  swipeUpDone: boolean; 
  hasZoomed: boolean;
  
  increaseScore: (amount: number) => void;
  registerTap: (isDouble: boolean) => void;
  unlockAchievement: (id: keyof Omit<GameState, 'totalScore' | 'tapCount' | 'doubleTapCount' | 'increaseScore' | 'registerTap' | 'unlockAchievement' | 'clearProgress'>) => void;
  clearProgress: () => void;
}

export const useGameStore = create<GameState>((set) => ({
  totalScore: 0,
  tapCount: 0,
  doubleTapCount: 0,
  hasLongPressed: false,
  hasDragged: false,
  swipeRightDone: false,
  swipeLeftDone: false,
  swipeUpDone: false,
  hasZoomed: false,

  increaseScore: (amount) => set((state) => ({ totalScore: state.totalScore + amount })),
  
  registerTap: (isDouble) => set((state) => ({
    tapCount: !isDouble ? state.tapCount + 1 : state.tapCount,
    doubleTapCount: isDouble ? state.doubleTapCount + 1 : state.doubleTapCount,
  })),

  unlockAchievement: (id) => set(() => ({ [id]: true })),

  clearProgress: () => set({
    totalScore: 0,
    tapCount: 0,
    doubleTapCount: 0,
    hasLongPressed: false,
    hasDragged: false,
    swipeRightDone: false,
    swipeLeftDone: false,
    swipeUpDone: false,
    hasZoomed: false
  }),
}));