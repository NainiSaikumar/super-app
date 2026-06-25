import { useEffect, useState } from "react";
import { getMovieDetails } from "../services/movieApi";

import "./MovieModal.css";

function MovieModal({ movie, onClose }) {
  const [details, setDetails] = useState(null);

  useEffect(() => {
    if (movie) {
      loadMovieDetails();
    }
  }, [movie]);

  const loadMovieDetails = async () => {
    const data = await getMovieDetails(movie.imdbID);
    setDetails(data);
  };

  if (!movie) return null;

  if (!details) {
    return (
      <div className="modal">
        <div className="modal-content">
          <h2>Loading...</h2>
        </div>
      </div>
    );
  }

  return (
    <div className="modal">

      <div className="modal-content">

        <div className="modal-header">

          <h2>{details.Title}</h2>

          <button
            className="close-btn"
            onClick={onClose}
          >
            ✕
          </button>

        </div>

        <div className="modal-body">

          <img
            src={details.Poster}
            alt={details.Title}
          />

          <div className="movie-details">

            <p><b>Year :</b> {details.Year}</p>

            <p><b>Genre :</b> {details.Genre}</p>

            <p><b>Language :</b> {details.Language}</p>

            <p><b>Actors :</b> {details.Actors}</p>

            <p><b>Director :</b> {details.Director}</p>

            <p><b>Runtime :</b> {details.Runtime}</p>

            <p><b>IMDb :</b> ⭐ {details.imdbRating}</p>

            <p><b>Plot :</b></p>

            <p>{details.Plot}</p>

          </div>

        </div>

      </div>

    </div>
  );
}

export default MovieModal;