import axios from "axios";

const API_KEY = "6b16851b634f3ef8f1e14d73e4430910";

const URL =
  "https://newsapi.org/v2/top-headlines?country=us&category=general";

export const getNews = async () => {
  try {
    const response = await axios.get(URL, {
      headers: {
        "X-Api-Key": API_KEY,
      },
    });

    return response.data.articles;
  } catch (error) {
    console.log(error);
    return [];
  }
};