import { create } from "zustand";

const useSearchStore = create((set) => ({
  recentHistory: [],
  favouriteSearch: [],

  setRecentHistory: (history) => {
    set({
      recentHistory: history,
    });
  },

  setFavouriteSearch: (favourites) => {
    set({
      favouriteSearch: favourites,
    });
  },
}));

export default useSearchStore;
