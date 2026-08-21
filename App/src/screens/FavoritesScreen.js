import React, { useEffect } from "react";
import { View, Text, ScrollView, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";

import useSearchStore from "../store/useSearchStore";

import { constStyles } from "../../styles/global/const";
import { searchScreenStyle } from "../../styles/screens/searchScreenStyle";
import { favouriteScreenStyle } from "../../styles/screens/favouriteScreenStyle";

function FavoritesScreen() {
  const favouriteSearch = useSearchStore((state) => state.favouriteSearch);
  const setFavouriteSearch = useSearchStore(
    (state) => state.setFavouriteSearch,
  );

  useEffect(() => {
    loadFavourite();
  }, []);

  const loadFavourite = async () => {
    try {
      const stored = await AsyncStorage.getItem("favouriteWord");
      if (stored && stored.length > 0) setFavouriteSearch(JSON.parse(stored));
    } catch (error) {
      console.error("Error loading favourite words:", err);
    }
  };

  return (
    <View style={[constStyles.flexDefault, searchScreenStyle.container]}>
      <View style={[favouriteScreenStyle.header]}>
        <Text style={[favouriteScreenStyle.header.text]}>Favorites Words</Text>
        <Ionicons name="bookmark" size={16} />
      </View>

      <ScrollView
        style={[favouriteScreenStyle.favouriteLists]}
        showsVerticalScrollIndicator={false}
      >
        <View style={[searchScreenStyle.recentList]}>
          {favouriteSearch.length > 0 ? (
            favouriteSearch.map((fav, index) => (
              <TouchableOpacity
                key={index}
                style={[searchScreenStyle.recentListCard]}
                // onPress={() => handleSearch(fav)}
              >
                <Ionicons
                  name="heart"
                  size={16}
                  style={[searchScreenStyle.recentListCard.recentListIcon]}
                />
                <Text style={[searchScreenStyle.recentListCard.recentListText]}>
                  {fav}
                </Text>
                <Ionicons name="chevron-forward-outline" size={16} />
              </TouchableOpacity>
            ))
          ) : (
            <>
              <View style={[searchScreenStyle.emptyList]}>
                <Ionicons name="heart-circle" size={30} />
                <Text style={[searchScreenStyle.emptyList.emptyListText]}>
                  Add to see favourite
                </Text>
              </View>
            </>
          )}
        </View>
      </ScrollView>
    </View>
  );
}

export default FavoritesScreen;
