export const filterData = (data) => {
  let filteredData = {
    word: "",
    audio: "",
    meanings: [],
    examples: [],
    synonyms: [],
    antonyms: [],
    sourceUrls: [],
    partOfSpeech: [],
    hindi: "",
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
