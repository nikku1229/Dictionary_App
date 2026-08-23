import axios from "axios";
import { DICT_API, TRAN_API, TRAN_API_KEY } from "@env";

export const searchWord = async (word) => {
  try {
    const res = await axios.get(`${DICT_API}/${word}`);
    return res.data;
  } catch (error) {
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
          "x-rapidapi-key": TRAN_API_KEY,
          "x-rapidapi-host": "google-api31.p.rapidapi.com",
          "Content-Type": "application/json",
        },
      },
    );

    return res.data;
  } catch (error) {
    throw error;
  }
};
