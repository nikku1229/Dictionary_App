import { View, Text, ScrollView, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";

import useSearchStore from "../store/useSearchStore";

import { constStyles } from "../../styles/global/const";
import { searchScreenStyle } from "../../styles/screens/searchScreenStyle";
import { favouriteScreenStyle } from "../../styles/screens/favouriteScreenStyle";

function FavoritesScreen() {
  const navigation = useNavigation();

  const { favouriteSearch, handleSearch } = useSearchStore();

  const navigateToHome = () => {
    navigation.navigate("Search", {
      screen: "Search",
    });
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
                onPress={() => {
                  navigateToHome();
                  handleSearch(fav);
                }}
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
            <View style={[searchScreenStyle.emptyList]}>
              <Ionicons name="heart-circle" size={50} color="#ccc" />
              <Text style={[searchScreenStyle.emptyList.emptyListText]}>
                No Favorites Yet
              </Text>
              <Text style={searchScreenStyle.emptyListSubText}>
                Add words to favorites from Search tab
              </Text>
            </View>
          )}
        </View>
      </ScrollView>
    </View>
  );
}

export default FavoritesScreen;
