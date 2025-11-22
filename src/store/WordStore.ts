import { create } from "zustand";

interface WordState {
  word: string;
  setWord: (w: string) => void;
}

export const useWordStore = create<WordState>((set) => ({
  word: "",
  setWord: (w) => set({ word: w }),
}));
