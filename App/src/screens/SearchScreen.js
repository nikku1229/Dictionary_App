import React, { useState, useRef, useEffect } from "react";
import {
  View,
  Text,
  TextInput,
  ScrollView,
  TouchableOpacity,
  FlatList,
  Linking,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useAudioPlayer } from "expo-audio";
import AsyncStorage from "@react-native-async-storage/async-storage";

import ResultSkeletonLoader from "../components/loaders/ResultSkeletonLoader";

import { constStyles } from "../../styles/global/const";
import { searchScreenStyle } from "../../styles/screens/searchScreenStyle";

import useSearchStore from "../store/useSearchStore";
import { searchWord, translateWord } from "../service/api";
import { filterData } from "../utils/common";

function SearchScreen() {
  const inputRef = useRef(null);

  const recentHistory = useSearchStore((state) => state.recentHistory);
  const setRecentHistory = useSearchStore((state) => state.setRecentHistory);
  const favouriteSearch = useSearchStore((state) => state.favouriteSearch);
  const setFavouriteSearch = useSearchStore(
    (state) => state.setFavouriteSearch,
  );

  const [searchInput, setSearchInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  useEffect(() => {
    loadRecentHistory();
  }, []);

  const loadRecentHistory = async () => {
    try {
      const stored = await AsyncStorage.getItem("recentHistory");
      if (stored && stored.length > 0) {
        setRecentHistory(JSON.parse(stored));
      }
    } catch (err) {
      console.error("Error loading recent history:", err);
    }
  };

  const saveRecent = async (word) => {
    try {
      let updated = [word, ...recentHistory.filter((w) => w !== word)];
      if (updated.length > 20) updated = updated.slice(0, 20);
      await AsyncStorage.setItem("recentHistory", JSON.stringify(updated));
      setRecentHistory(updated);
    } catch (error) {
      console.error("Error saving recent word:", error);
    }
  };

  const handleSearch = async (word) => {
    if (!word.trim()) return;

    setLoading(true);
    setResult(null);

    try {
      saveRecent(word);
      setSearchInput("");

      const [dictResponse, transResponse] = await Promise.all([
        searchWord(word).catch((err) => {
          console.error("Dictionary API error:", err);
          return null;
        }),
        translateWord(word).catch((err) => {
          console.error("Translation API error:", err);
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
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  const handleClearRecent = async () => {
    try {
      await AsyncStorage.removeItem("recentHistory");
      setRecentHistory([]);
    } catch (error) {
      console.error("Error clearing recent history:", error);
    }
  };

  const player = useAudioPlayer(result?.audio || "");

  const handleAudioPlay = () => {
    if (result?.audio) {
      player.seekTo(0);
      player.play();
    }
  };

  const checkFavourite = (favourite) => {
    return favouriteSearch.includes(favourite);
  };

  const handleFavourite = async (favourite) => {
    if (!favourite) return;

    const isFavourite = checkFavourite(favourite);

    if (isFavourite) {
      try {
        const updated = favouriteSearch.filter((f) => f !== favourite);

        await AsyncStorage.setItem("favouriteWord", JSON.stringify(updated));
        setFavouriteSearch(updated);
      } catch (error) {
        console.error("Error removing word to favourites:", error);
      }
    } else {
      try {
        const updated = [
          favourite,
          ...favouriteSearch.filter((f) => f !== favourite),
        ];

        await AsyncStorage.setItem("favouriteWord", JSON.stringify(updated));
        setFavouriteSearch(updated);
      } catch (error) {
        console.error("Error adding word to favourites:", error);
      }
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
          onSubmitEditing={() => handleSearch(searchInput)}
          returnKeyType="search"
          ref={inputRef}
        />
        <TouchableOpacity
          onPress={() => handleSearch(searchInput)}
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
        {loading ? (
          <>
            <View>
              <ResultSkeletonLoader />
            </View>
          </>
        ) : result ? (
          <ScrollView
            style={[searchScreenStyle.resultContainer]}
            showsVerticalScrollIndicator={false}
          >
            <TouchableOpacity
              style={[searchScreenStyle.resultBackBtn]}
              onPress={() => setResult(null)}
            >
              <Ionicons name="chevron-back" />
              <Text>Back</Text>
            </TouchableOpacity>

            <View style={[searchScreenStyle.resultWordTitle]}>
              <View style={[searchScreenStyle.resultWordTitle.resultWord]}>
                <Text style={[searchScreenStyle.resultWordTitle.word]}>
                  {result.word}
                </Text>
                {result?.hindi?.length !== 0 && (
                  <Text
                    style={[
                      searchScreenStyle.resultWordTitle.metaWord,
                      searchScreenStyle.resultWordTitle.transalteWord,
                    ]}
                  >
                    {result.hindi}
                  </Text>
                )}
                <View style={[searchScreenStyle.resultWordTitle.posContainer]}>
                  {result.partOfSpeech.map((pos, i) => (
                    <Text
                      key={i}
                      style={[
                        searchScreenStyle.resultWordTitle.metaWord,
                        searchScreenStyle.list,
                      ]}
                    >
                      {pos}
                    </Text>
                  ))}
                </View>
              </View>
              {result.audio.length !== 0 && (
                <TouchableOpacity
                  style={[searchScreenStyle.resultWordTitle.voiceBtn]}
                  onPress={() => handleAudioPlay(result.audio)}
                >
                  <Ionicons name="volume-high" size={26} />
                </TouchableOpacity>
              )}
            </View>

            {result.meanings?.length !== 0 && (
              <View style={[searchScreenStyle.sectionContainer]}>
                <Text style={[searchScreenStyle.sectionTitle]}>Meanings</Text>

                <View style={[searchScreenStyle.meaningListContainer]}>
                  {result.meanings?.map((item, i) => (
                    <Text style={[searchScreenStyle.meaningList]} key={i}>
                      {item}
                    </Text>
                  ))}
                </View>
              </View>
            )}

            {result.examples?.length !== 0 && (
              <View style={[searchScreenStyle.sectionContainer]}>
                <Text style={[searchScreenStyle.sectionTitle]}>Examples</Text>

                <View style={[searchScreenStyle.meaningListContainer]}>
                  {result.examples?.map((item, i) => (
                    <View style={[searchScreenStyle.exampleList]} key={i}>
                      <Text>{i + 1}.</Text>
                      <Text>{item}</Text>
                    </View>
                  ))}
                </View>
              </View>
            )}

            {result.synonyms?.length !== 0 && (
              <View style={[searchScreenStyle.sectionContainer]}>
                <Text style={[searchScreenStyle.sectionTitle]}>Synonyms</Text>
                <View style={[searchScreenStyle.sectionList]}>
                  {result.synonyms?.map((word, i) => (
                    <Text key={i} style={[searchScreenStyle.list]}>
                      {word}
                    </Text>
                  ))}
                </View>
              </View>
            )}

            {result.antonyms?.length !== 0 && (
              <View style={[searchScreenStyle.sectionContainer]}>
                <Text style={[searchScreenStyle.sectionTitle]}>Antonyms</Text>
                <View style={[searchScreenStyle.sectionList]}>
                  {result.antonyms?.map((word, i) => (
                    <Text key={i} style={[searchScreenStyle.list]}>
                      {word}
                    </Text>
                  ))}
                </View>
              </View>
            )}

            <View
              style={[
                searchScreenStyle.sectionContainer,
                searchScreenStyle.footerBtns,
              ]}
            >
              <TouchableOpacity
                style={[
                  searchScreenStyle.footerbtn,
                  searchScreenStyle.primarybtn,
                ]}
                onPress={() => handleFavourite(result.word)}
              >
                <Ionicons
                  name={
                    checkFavourite(result?.word)
                      ? "bookmark"
                      : "bookmark-outline"
                  }
                  size={18}
                  color="#fff"
                />
                <Text style={[searchScreenStyle.primarybtn.btnText]}>
                  {checkFavourite(result?.word)
                    ? "Remove favourite"
                    : "Add to favourite"}
                </Text>
              </TouchableOpacity>

              {result.sourceUrls.length && (
                <TouchableOpacity
                  style={[
                    searchScreenStyle.footerbtn,
                    searchScreenStyle.secondarybtn,
                  ]}
                  onPress={() => Linking.openURL(result.sourceUrls[0])}
                >
                  <Ionicons name="link" size={18} />
                  <Text style={[searchScreenStyle.secondarybtn.btnText]}>
                    Resource
                  </Text>
                </TouchableOpacity>
              )}
            </View>
          </ScrollView>
        ) : (
          <>
            <View style={[searchScreenStyle.recentHeader]}>
              <Text style={[searchScreenStyle.recentTitle]}>
                Recent Searches
              </Text>

              <TouchableOpacity
                style={[searchScreenStyle.recentDeleteBtn]}
                onPress={handleClearRecent}
              >
                <Ionicons name="trash-outline" size={12} color="white" />
                <Text style={[searchScreenStyle.recentDeleteBtn.textColor]}>
                  Clear
                </Text>
              </TouchableOpacity>
            </View>

            <ScrollView
              style={[constStyles.flexDefault]}
              showsVerticalScrollIndicator={false}
            >
              <View style={[searchScreenStyle.recentList]}>
                {recentHistory.length > 0 ? (
                  recentHistory.map((recent, index) => (
                    <TouchableOpacity
                      key={index}
                      style={[searchScreenStyle.recentListCard]}
                      onPress={() => handleSearch(recent)}
                    >
                      <Ionicons
                        name="refresh"
                        size={16}
                        style={[
                          searchScreenStyle.recentListCard.recentListIcon,
                        ]}
                      />
                      <Text
                        style={[
                          searchScreenStyle.recentListCard.recentListText,
                        ]}
                      >
                        {recent}
                      </Text>
                      {checkFavourite(recent) && (
                        <Ionicons name="heart-circle-outline" size={16} />
                      )}
                      <Ionicons name="chevron-forward-outline" size={16} />
                    </TouchableOpacity>
                  ))
                ) : (
                  <View style={[searchScreenStyle.emptyList]}>
                    <Ionicons name="pencil" size={30} />
                    <Text style={[searchScreenStyle.emptyList.emptyListText]}>
                      Search your word
                    </Text>
                  </View>
                )}
              </View>
            </ScrollView>
          </>
        )}
      </View>
    </View>
  );
}

export default SearchScreen;
