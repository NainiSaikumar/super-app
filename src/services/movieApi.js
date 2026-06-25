import axios from "axios";

const API_KEY = "7c3f3689";

const BASE_URL = "https://www.omdbapi.com/";

export const getMovies = async (category) => {
  try {
    const response = await axios.get(BASE_URL, {
      params: {
        apikey: API_KEY,
        s: category,
      },
    });

    if (response.data.Response === "True") {
      return response.data.Search;
    }

    return [];
  } catch (error) {
    console.error(error);
    return [];
  }
};

export const getMovieDetails = async (id) => {
  try {
    const response = await axios.get(BASE_URL, {
      params: {
        apikey: API_KEY,
        i: id,
        plot: "full",
      },
    });

    return response.data;
  } catch (error) {
    console.error(error);
    return null;
  }
};