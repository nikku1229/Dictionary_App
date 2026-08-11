import React, { useState, useRef } from "react";
import {
  View,
  Text,
  TextInput,
  ScrollView,
  TouchableOpacity,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

import { constStyles } from "../../styles/global/const";
import { searchScreenStyle } from "../../styles/screens/searchScreenStyle";

import { searchWord } from "../service/api";

function SearchScreen() {
  const inputRef = useRef(null);

  const [searchInput, setSearchInput] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSearch = async () => {
    if (!searchInput.trim()) return;

    setLoading(true);

    try {
      setSearchInput("");
      const res = await searchWord(searchInput);
      const parseData = res[0];
      console.log(parseData);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={[constStyles.flexDefault, searchScreenStyle.container]}>
      <View style={[searchScreenStyle.inputTrigger]}>
        <Ionicons
          name="search"
          size={20}
          color="#999"
          style={[constStyles.inputIcon, searchScreenStyle.inputSearchIcon]}
        />
        <TextInput
          style={[searchScreenStyle.searchInput]}
          placeholder={loading ? "Searching....." : "Search for a word..."}
          placeholderTextColor="#999"
          autoCapitalize="none"
          autoCorrect={false}
          value={searchInput}
          onChangeText={setSearchInput}
          onSubmitEditing={handleSearch}
          returnKeyType="search"
          ref={inputRef}
        />
        <TouchableOpacity
          onPress={handleSearch}
          style={[constStyles.inputIcon, searchScreenStyle.inputArrowIcon]}
          disabled={loading}
        >
          <Ionicons
            name="arrow-forward"
            size={22}
            color={loading ? "#999" : "#000"}
          />
        </TouchableOpacity>
      </View>

      <View style={[constStyles.flexDefault, searchScreenStyle.recentTrigger]}>
        <Text style={[searchScreenStyle.recentTitle]}>Recent Searches</Text>

        <ScrollView
          style={[constStyles.flexDefault]}
          showsVerticalScrollIndicator={false}
        >
          <View style={[searchScreenStyle.recentList]}>
            <TouchableOpacity style={[searchScreenStyle.recentListCard]}>
              <Ionicons
                name="refresh"
                size={16}
                style={[searchScreenStyle.recentListCard.recentListIcon]}
              />
              <Text style={[searchScreenStyle.recentListCard.recentListText]}>
                Recent
              </Text>
              <Ionicons name="chevron-forward-outline" size={16} />
            </TouchableOpacity>
            {/* <View style={[searchScreenStyle.emptyList]}>
              <Ionicons name="pencil" size={30} />
              <Text style={[searchScreenStyle.emptyList.emptyListText]}>
                Search your first word
              </Text>
            </View> */}
          </View>
        </ScrollView>
      </View>
    </View>
  );
}

export default SearchScreen;
