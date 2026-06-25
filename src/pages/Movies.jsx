import { useEffect, useState } from "react";
import useStore from "../store/useStore";
import { getMovies } from "../services/movieApi";
import MovieCard from "../components/MovieCard";
import MovieModal from "../components/MovieModal";
import "../styles/movies.css";

function Movies() {
  const { categories } = useStore();

  const savedCategories =
    categories.length === 0
      ? JSON.parse(localStorage.getItem("categories")) || []
      : categories;

  const [movies, setMovies] = useState([]);
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadMovies();
  }, []);

  const loadMovies = async () => {
    let allMovies = [];

    for (const category of savedCategories) {
      const data = await getMovies(category);

      if (data && data.length > 0) {
        allMovies = [...allMovies, ...data];
      }
    }

    // Remove duplicate movies
    const uniqueMovies = allMovies.filter(
      (movie, index, self) =>
        index === self.findIndex((m) => m.imdbID === movie.imdbID)
    );

    setMovies(uniqueMovies);
    setLoading(false);
  };

  if (loading) {
    return (
      <div className="movies-page">
        <h2>Loading Movies...</h2>
      </div>
    );
  }

  return (
    <div className="movies-page">

      <h1 className="movies-title">
        Recommended Movies
      </h1>

      <div className="movies-grid">
        {movies.map((movie) => (
          <MovieCard
            key={movie.imdbID}
            movie={movie}
            onClick={() => setSelectedMovie(movie)}
          />
        ))}
      </div>

      <MovieModal
        movie={selectedMovie}
        onClose={() => setSelectedMovie(null)}
      />

    </div>
  );
}

export default Movies;