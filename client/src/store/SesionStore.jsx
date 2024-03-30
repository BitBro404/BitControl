import { create } from "zustand";

export const SesionStore = create((set) => ({
  PAT: null,
  RAT: null,
  isLogged: false,
  timer: 0,
  setTokens: (data) =>
    set({ PAT: data.access, RAT: data.refresh, isLogged: true }),
  destroySesion: () => set({ PAT: null, RAT: null, isLogged: false, timer: 0 }),
  incrementTimer: () => set((state) => ({ timer: state.timer + 1 })),
}));
