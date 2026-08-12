import React, { useState, useRef } from "react";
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

import { constStyles } from "../../styles/global/const";
import { searchScreenStyle } from "../../styles/screens/searchScreenStyle";

import { searchWord } from "../service/api";

function SearchScreen() {
  const inputRef = useRef(null);

  const [searchInput, setSearchInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [recentHistory, setRecentHistory] = useState([]);
  const [result, setResult] = useState(null);

  const saveRecent = (word) => {
    try {
      let updated = [word, ...recentHistory.filter((w) => w !== word)];
      if (updated.length > 20) updated = updated.slice(0, 20);
      setRecentHistory(updated);
      // await AsyncStorage.setItem('recentHistory', JSON.stringify(updated));
    } catch (error) {
      console.error("Error saving recent word:", error);
    }
  };

  const filterData = (data) => {
    let filteredData = {
      word: "",
      audio: "",
      meanings: [],
      examples: [],
      synonyms: [],
      antonyms: [],
      sourceUrls: [],
      partOfSpeech: [],
    };

    // Basic info
    filteredData.word = data.word || "";
    filteredData.audio = data.phonetics[0]?.audio || "";
    filteredData.sourceUrls = data.sourceUrls || [];

    // Process all meanings
    if (data.meanings && data.meanings.length > 0) {
      data.meanings.forEach((meaning) => {
        // Part of speech
        if (meaning.partOfSpeech) {
          filteredData.partOfSpeech.push(meaning.partOfSpeech);
        }

        // Process definitions
        if (meaning.definitions && meaning.definitions.length > 0) {
          meaning.definitions.slice(0, 2).forEach((def) => {
            // Meaning
            if (def.definition) {
              filteredData.meanings.push(def.definition);
            }

            // Examples
            if (def.example) {
              filteredData.examples.push(def.example);
            }

            // Synonyms from definitions
            if (def.synonyms && def.synonyms.length > 0) {
              def.synonyms.forEach((syn) => {
                if (syn && !filteredData.synonyms.includes(syn)) {
                  filteredData.synonyms.push(syn);
                }
              });
            }

            // Antonyms from definitions
            if (def.antonyms && def.antonyms.length > 0) {
              def.antonyms.forEach((ant) => {
                if (ant && !filteredData.antonyms.includes(ant)) {
                  filteredData.antonyms.push(ant);
                }
              });
            }
          });
        }

        // Synonyms from meaning level
        if (meaning.synonyms && meaning.synonyms.length > 0) {
          meaning.synonyms.forEach((syn) => {
            if (syn && !filteredData.synonyms.includes(syn)) {
              filteredData.synonyms.push(syn);
            }
          });
        }

        // Antonyms from meaning level
        if (meaning.antonyms && meaning.antonyms.length > 0) {
          meaning.antonyms.forEach((ant) => {
            if (ant && !filteredData.antonyms.includes(ant)) {
              filteredData.antonyms.push(ant);
            }
          });
        }
      });
    }

    return filteredData;
  };

  const handleSearch = async () => {
    if (!searchInput.trim()) return;

    setLoading(true);

    try {
      saveRecent(searchInput);
      setSearchInput("");
      const res = await searchWord(searchInput);
      const parseData = res[0];
      const filteredData = filterData(parseData);
      setResult(filteredData);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  const player = useAudioPlayer(result?.audio || "");

  const handleAudioPlay = () => {
    if (result?.audio) {
      player.seekTo(0);
      player.play();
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
        {loading ? (
          <>
            <View>
              <Text>Searching......</Text>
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
                <Text
                  style={[
                    searchScreenStyle.resultWordTitle.metaWord,
                    searchScreenStyle.resultWordTitle.transalteWord,
                  ]}
                >
                  Hindi Meaning
                </Text>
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
              >
                <Ionicons name="bookmark-outline" size={18} color="#fff" />
                <Text style={[searchScreenStyle.primarybtn.btnText]}>
                  Add to favourite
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
                onPress={() => setRecentHistory([])}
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
                      <Ionicons name="chevron-forward-outline" size={16} />
                    </TouchableOpacity>
                  ))
                ) : (
                  <View style={[searchScreenStyle.emptyList]}>
                    <Ionicons name="pencil" size={30} />
                    <Text style={[searchScreenStyle.emptyList.emptyListText]}>
                      Search your first word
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
