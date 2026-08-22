import React, { useState, useCallback, useMemo } from "react";
import {
  View,
  Text,
  TextInput,
  ScrollView,
  TouchableOpacity,
  Animated,
  StyleSheet,
  FlatList,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { dictionaryData, searchDictionary } from "../service/browserData";

const getAllWords = () => {
  const words = [];
  Object.keys(dictionaryData).forEach((letter) => {
    dictionaryData[letter].forEach((word, index) => {
      words.push({
        ...word,
        letter: letter,
        id: `${letter}-${word.word}-${index}`,
      });
    });
  });
  return words;
};

const WordItem = React.memo(({ item, isExpanded, onPress }) => {
  return (
    <View style={styles.wordItemContainer}>
      <TouchableOpacity
        style={styles.wordItem}
        onPress={() => onPress(item.word)}
        activeOpacity={0.7}
      >
        <View style={styles.wordLeft}>
          <Text style={styles.wordLetter}>{item.letter}</Text>
          <Text style={styles.wordText}>{item.word}</Text>
        </View>
        <Ionicons
          name={isExpanded ? "chevron-up" : "chevron-down"}
          size={20}
          color="#666"
        />
      </TouchableOpacity>

      {isExpanded && (
        <Animated.View style={styles.meaningContainer}>
          <Text style={styles.meaningText}>{item.meaning}</Text>
        </Animated.View>
      )}
    </View>
  );
});

export default function BrowserScreen() {
  const [expandedWord, setExpandedWord] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [isSearching, setIsSearching] = useState(false);

  const allWords = useMemo(() => getAllWords(), []);

  const handleWordPress = useCallback((word) => {
    setExpandedWord((prev) => (prev === word ? null : word));
  }, []);

  const handleSearch = useCallback((query) => {
    setSearchQuery(query);
    if (query.trim()) {
      const results = searchDictionary(query);
      const resultsWithId = results.map((item, index) => ({
        ...item,
        id: `${item.letter}-${item.word}-${index}-${Date.now()}`,
      }));
      setSearchResults(resultsWithId);
      setIsSearching(true);
    } else {
      setIsSearching(false);
      setSearchResults([]);
    }
  }, []);

  const clearSearch = useCallback(() => {
    setSearchQuery("");
    setIsSearching(false);
    setSearchResults([]);
  }, []);

  const renderItem = useCallback(
    ({ item }) => {
      return (
        <WordItem
          item={item}
          isExpanded={expandedWord === item.word}
          onPress={handleWordPress}
        />
      );
    },
    [expandedWord, handleWordPress],
  );

  const renderSearchResults = useCallback(() => {
    if (!isSearching || searchResults.length === 0) {
      return (
        <View style={styles.noResultsContainer}>
          <Ionicons name="search-outline" size={60} color="#ccc" />
          <Text style={styles.noResultsText}>
            {searchQuery.trim()
              ? "No words found"
              : "Type to search dictionary"}
          </Text>
        </View>
      );
    }

    return (
      <View style={styles.searchResultsContainer}>
        <Text style={styles.searchResultsCount}>
          Found {searchResults.length} results
        </Text>
        {searchResults.map((item, index) => (
          <WordItem
            key={item.id || `${item.word}-${index}`}
            item={item}
            isExpanded={expandedWord === item.word}
            onPress={handleWordPress}
          />
        ))}
      </View>
    );
  }, [isSearching, searchResults, searchQuery, expandedWord, handleWordPress]);

  return (
    <View style={styles.container}>
      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <Ionicons
          name="search"
          size={20}
          color="#999"
          style={styles.searchIcon}
        />
        <TextInput
          style={styles.searchInput}
          placeholder="Search dictionary..."
          placeholderTextColor="#999"
          value={searchQuery}
          onChangeText={handleSearch}
          autoCapitalize="none"
          autoCorrect={false}
          returnKeyType="search"
        />
        {searchQuery.length > 0 && (
          <TouchableOpacity onPress={clearSearch} style={styles.clearButton}>
            <Ionicons name="close-circle" size={20} color="#999" />
          </TouchableOpacity>
        )}
      </View>

      {/* Content */}
      <View style={styles.contentContainer}>
        {isSearching ? (
          <ScrollView
            style={styles.wordsList}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.wordsListContent}
          >
            {renderSearchResults()}
          </ScrollView>
        ) : (
          <FlatList
            data={allWords}
            renderItem={renderItem}
            keyExtractor={(item) => item.id}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.wordsListContent}
            initialNumToRender={20}
            maxToRenderPerBatch={20}
            windowSize={10}
            removeClippedSubviews={true}
            extraData={expandedWord}
          />
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "white",
  },
  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    margin: 16,
    paddingHorizontal: 16,
    borderRadius: 12,
    height: 50,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  searchIcon: {
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: "#333",
    height: "100%",
  },
  clearButton: {
    padding: 4,
  },
  contentContainer: {
    flex: 1,
    paddingHorizontal: 16,
  },
  wordsList: {
    flex: 1,
  },
  wordsListContent: {
    paddingBottom: 10,
  },
  wordItemContainer: {
    backgroundColor: "#fff",
    borderRadius: 12,
    marginBottom: 8,
    overflow: "hidden",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  wordItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 14,
    paddingHorizontal: 16,
    backgroundColor: "#fff",
  },
  wordLeft: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },
  wordLetter: {
    fontSize: 12,
    fontWeight: "700",
    color: "#007AFF",
    backgroundColor: "#E8F0FE",
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 4,
    marginRight: 12,
  },
  wordText: {
    fontSize: 16,
    color: "#333",
    fontWeight: "500",
  },
  meaningContainer: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: "#F8F9FA",
    borderTopWidth: 1,
    borderTopColor: "#F0F0F0",
  },
  meaningText: {
    fontSize: 14,
    color: "#555",
    lineHeight: 22,
  },
  searchResultsContainer: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 16,
  },
  searchResultsCount: {
    fontSize: 14,
    color: "#666",
    marginBottom: 12,
    fontWeight: "500",
  },
  noResultsContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingTop: 80,
  },
  noResultsText: {
    fontSize: 16,
    color: "#999",
    marginTop: 12,
    fontWeight: "500",
  },
});
