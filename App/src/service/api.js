import axios from "axios";

const API = "https://api.dictionaryapi.dev/api/v2/entries/en";

const TRAN_API = "https://google-api31.p.rapidapi.com/gtranslate";

const API_KEY = "4f3c8eed0bmsheaa9675767a81cdp1ce779jsne60cf6e01bb8";

export const searchWord = async (word) => {
  try {
    const res = await axios.get(`${API}/${word}`);
    return res.data;
  } catch (error) {
    if (error.response && error.response.status === 404) {
      throw new Error("Word not found");
    }
    throw error;
  }
};

export const translateWord = async (word) => {
  try {
    const res = await axios.post(
      TRAN_API,
      {
        text: word,
        to: "hi",
        from_lang: "en",
      },
      {
        headers: {
          "x-rapidapi-key": API_KEY,
          "x-rapidapi-host": "google-api31.p.rapidapi.com",
          "Content-Type": "application/json",
        },
      },
    );

    return res.data;
  } catch (error) {
    if (error.response && error.response.status === 404) {
      throw new Error("Word not found");
    }
    throw error;
  }
};
