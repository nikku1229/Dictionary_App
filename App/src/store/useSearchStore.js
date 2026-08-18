import { create } from "zustand";

const useSearchStore = create((set) => ({
  recentHistory: [],

  setRecentHistory: (history) => {
    set({
      recentHistory: history,
    });
  },
}));

export default useSearchStore;
