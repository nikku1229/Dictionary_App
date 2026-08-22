import { useRef } from "react";
import {
  View,
  Text,
  TextInput,
  ScrollView,
  TouchableOpacity,
  Linking,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useAudioPlayer } from "expo-audio";

import ResultSkeletonLoader from "../components/loaders/ResultSkeletonLoader";

import { constStyles } from "../../styles/global/const";
import { searchScreenStyle } from "../../styles/screens/searchScreenStyle";

import useSearchStore from "../store/useSearchStore";

function SearchScreen() {
  const inputRef = useRef(null);

  const {
    searchInput,
    setSearchInput,
    loading,
    result,
    setResult,
    recentHistory,
    favouriteSearch,
    handleSearch,
    addToFavourite,
    removeFromFavourite,
    handleClearRecent,
  } = useSearchStore();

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

    checkFavourite(favourite)
      ? removeFromFavourite(favourite)
      : addToFavourite(favourite);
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

              {recentHistory.length > 0 && (
                <TouchableOpacity
                  style={[searchScreenStyle.recentDeleteBtn]}
                  onPress={handleClearRecent}
                >
                  <Ionicons name="trash-outline" size={12} color="white" />
                  <Text style={[searchScreenStyle.recentDeleteBtn.textColor]}>
                    Clear
                  </Text>
                </TouchableOpacity>
              )}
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
