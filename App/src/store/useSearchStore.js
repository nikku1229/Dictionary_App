import { create } from "zustand";

const useSearchStore = create((set) => ({
  recentHistory: [],
}));

export default useSearchStore;
