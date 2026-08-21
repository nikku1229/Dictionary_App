import React, { useState, useRef } from "react";
import {
  View,
  Text,
  TextInput,
  ScrollView,
  TouchableOpacity,
  FlatList,
  Animated,
  StyleSheet,
  Dimensions,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import {
  alphabet,
  dictionaryData,
  searchDictionary,
} from "../service/browserData";

const { height } = Dimensions.get("window");

export default function BrowserScreen() {
  const [selectedLetter, setSelectedLetter] = useState("A");
  const [expandedWord, setExpandedWord] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [isSearching, setIsSearching] = useState(false);
  const scrollViewRef = useRef(null);

  // For jump scroller animation
  const scrollY = useRef(new Animated.Value(0)).current;

  // Handle letter selection
  const handleLetterSelect = (letter) => {
    setSelectedLetter(letter);
    setExpandedWord(null);
    setIsSearching(false);
    setSearchQuery("");
    setSearchResults([]);

    // Scroll to top when letter changes
    if (scrollViewRef.current) {
      scrollViewRef.current.scrollTo({ y: 0, animated: true });
    }
  };

  // Handle word click - toggle accordion
  const handleWordPress = (word) => {
    if (expandedWord === word) {
      setExpandedWord(null);
    } else {
      setExpandedWord(word);
    }
  };

  // Handle search
  const handleSearch = (query) => {
    setSearchQuery(query);
    if (query.trim()) {
      const results = searchDictionary(query);
      setSearchResults(results);
      setIsSearching(true);
    } else {
      setIsSearching(false);
      setSearchResults([]);
    }
  };

  // Clear search
  const clearSearch = () => {
    setSearchQuery("");
    setIsSearching(false);
    setSearchResults([]);
  };

  // Render each word item with accordion
  const renderWordItem = (item, index) => {
    const isExpanded = expandedWord === item.word;

    return (
      <View key={index} style={styles.wordItemContainer}>
        <TouchableOpacity
          style={styles.wordItem}
          onPress={() => handleWordPress(item.word)}
          activeOpacity={0.7}
        >
          <Text style={styles.wordText}>{item.word}</Text>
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
  };

  // Render letter section
  const renderLetterSection = (letter) => {
    const words = dictionaryData[letter] || [];

    return (
      <View key={letter} style={styles.letterSection}>
        <View style={styles.letterHeader}>
          <Text style={styles.letterTitle}>{letter}</Text>
        </View>
        {words.map((item, index) => renderWordItem(item, index))}
      </View>
    );
  };

  // Render alphabet jump scroller
  const renderJumpScroller = () => {
    return (
      <View style={styles.jumpScroller}>
        {alphabet.map((letter) => (
          <TouchableOpacity
            key={letter}
            style={[
              styles.jumpScrollerItem,
              selectedLetter === letter && styles.jumpScrollerItemActive,
            ]}
            onPress={() => handleLetterSelect(letter)}
          >
            <Text
              style={[
                styles.jumpScrollerText,
                selectedLetter === letter && styles.jumpScrollerTextActive,
              ]}
            >
              {letter}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    );
  };

  // Render search results
  const renderSearchResults = () => {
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
        {searchResults.map((item, index) => renderWordItem(item, index))}
      </View>
    );
  };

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
        />
        {searchQuery.length > 0 && (
          <TouchableOpacity onPress={clearSearch} style={styles.clearButton}>
            <Ionicons name="close-circle" size={20} color="#999" />
          </TouchableOpacity>
        )}
      </View>

      {/* Main Content */}
      <View style={styles.contentContainer}>
        {/* Words List */}
        <ScrollView
          ref={scrollViewRef}
          style={styles.wordsList}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.wordsListContent}
        >
          {isSearching
            ? renderSearchResults()
            : alphabet.map((letter) => renderLetterSection(letter))}
        </ScrollView>

        {/* Jump Scroller */}
        {!isSearching && renderJumpScroller()}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F5F5",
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
    flexDirection: "row",
  },
  wordsList: {
    flex: 1,
  },
  wordsListContent: {
    paddingBottom: 20,
  },
  letterSection: {
    backgroundColor: "#fff",
    marginHorizontal: 16,
    marginBottom: 12,
    borderRadius: 12,
    overflow: "hidden",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  letterHeader: {
    backgroundColor: "#007AFF",
    paddingVertical: 10,
    paddingHorizontal: 16,
  },
  letterTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#fff",
  },
  wordItemContainer: {
    borderBottomWidth: 1,
    borderBottomColor: "#F0F0F0",
  },
  wordItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 14,
    paddingHorizontal: 16,
    backgroundColor: "#fff",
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
  jumpScroller: {
    position: "absolute",
    right: 4,
    top: 0,
    bottom: 0,
    justifyContent: "center",
    paddingVertical: 10,
    backgroundColor: "rgba(255,255,255,0.9)",
    borderRadius: 20,
    paddingHorizontal: 4,
  },
  jumpScrollerItem: {
    width: 22,
    height: 22,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 11,
    marginVertical: 1,
  },
  jumpScrollerItemActive: {
    backgroundColor: "#007AFF",
  },
  jumpScrollerText: {
    fontSize: 10,
    color: "#666",
    fontWeight: "600",
  },
  jumpScrollerTextActive: {
    color: "#fff",
  },
  searchResultsContainer: {
    backgroundColor: "#fff",
    marginHorizontal: 16,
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
