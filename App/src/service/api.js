import axios from "axios";

const API = "https://api.dictionaryapi.dev/api/v2/entries/en";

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
