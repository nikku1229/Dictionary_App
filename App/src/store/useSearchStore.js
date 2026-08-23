import { create } from "zustand";
import { searchWord, translateWord } from "../service/api";
import { filterData } from "../utils/filterData";
import AsyncStorage from "@react-native-async-storage/async-storage";

const useSearchStore = create((set, get) => ({
  recentHistory: [],
  favouriteSearch: [],
  loading: false,
  result: null,
  searchInput: "",
  toast: null,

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

  setLoading: (value) => {
    set({
      loading: value,
    });
  },

  setResult: (value) => {
    set({
      result: value,
    });
  },

  setSearchInput: (value) => {
    set({
      searchInput: value,
    });
  },

  setToast: (message) => {
    set({
      toast: null,
    });

    set({
      toast: message,
    });

    setTimeout(() => {
      set({
        toast: null,
      });
    }, 1500);
  },

  handleSearch: async (word) => {
    if (!word.trim()) return;

    const { saveRecent, setLoading, setResult, setSearchInput, setToast } =
      get();

    setLoading(true);
    setResult(null);

    try {
      await saveRecent(word);
      setSearchInput("");

      const [dictResponse, transResponse] = await Promise.all([
        searchWord(word).catch((err) => {
          if (err.response && err.response.status === 404) {
            setToast("Word not found");
          } else {
            setToast("Error to find");
          }

          return null;
        }),
        translateWord(word).catch((err) => {
          return null;
        }),
      ]);

      if (dictResponse && dictResponse.length > 0) {
        const filteredData = filterData(dictResponse[0]);

        if (transResponse) {
          filteredData.hindi = transResponse.translated_text;
        }

        setResult(filteredData);
      }
    } catch (error) {
      setToast("Internal error");
    } finally {
      setLoading(false);
    }
  },

  saveRecent: async (word) => {
    if (!word) return;

    const { recentHistory, setRecentHistory, setToast } = get();

    try {
      let updated = [word, ...recentHistory.filter((w) => w !== word)];
      if (updated.length > 20) updated = updated.slice(0, 20);
      await AsyncStorage.setItem("recentHistory", JSON.stringify(updated));
      setRecentHistory(updated);
    } catch (error) {
      setToast("Error saving recent word");
    }
  },

  addToFavourite: async (favourite) => {
    if (!favourite) return;

    const { favouriteSearch, setFavouriteSearch, setToast } = get();

    try {
      const updated = [
        favourite,
        ...favouriteSearch.filter((f) => f !== favourite),
      ];

      await AsyncStorage.setItem("favouriteWord", JSON.stringify(updated));
      setFavouriteSearch(updated);
      setToast("Added to favourite");
    } catch (error) {
      setToast("Failed to add favourite");
    }
  },

  removeFromFavourite: async (favourite) => {
    if (!favourite) return;

    const { favouriteSearch, setFavouriteSearch, setToast } = get();

    try {
      const updated = favouriteSearch.filter((f) => f !== favourite);

      await AsyncStorage.setItem("favouriteWord", JSON.stringify(updated));
      setFavouriteSearch(updated);
      setToast("Removed from favourite");
    } catch (error) {
      setToast("Failed to remove favourite");
    }
  },

  handleClearRecent: async () => {
    const { setRecentHistory, setToast } = get();
    try {
      await AsyncStorage.removeItem("recentHistory");
      setRecentHistory([]);
      setToast("Recent chat deleted");
    } catch (error) {
      setToast("Failed to delete");
    }
  },

  loadFavourite: async () => {
    const { setFavouriteSearch } = get();

    try {
      const stored = await AsyncStorage.getItem("favouriteWord");
      if (stored && stored.length > 0) setFavouriteSearch(JSON.parse(stored));
    } catch (error) {
      console.error("Error loading favourite words:", err);
    }
  },

  loadRecentHistory: async () => {
    const { setRecentHistory } = get();

    try {
      const stored = await AsyncStorage.getItem("recentHistory");
      if (stored && stored.length > 0) setRecentHistory(JSON.parse(stored));
    } catch (err) {
      console.error("Error loading recent history:", err);
    }
  },
}));

export default useSearchStore;
