import { useNavigate } from "react-router-dom";
import WeatherWidget from "../components/WeatherWidget";
import NewsWidget from "../components/NewsWidget";
import TimerWidget from "../components/TimerWidget";
import NotesWidget from "../components/NotesWidget";
import useStore from "../store/useStore";
import "./Dashboard.css";

function Dashboard() {
  const navigate = useNavigate();

  const { user, categories } = useStore();

  // Get data from localStorage if Zustand is empty
  const savedUser =
    Object.keys(user).length === 0
      ? JSON.parse(localStorage.getItem("user")) || {}
      : user;

  const savedCategories =
    categories.length === 0
      ? JSON.parse(localStorage.getItem("categories")) || []
      : categories;

  return (
    <div className="dashboard-container">

      {/* Profile Card */}
      <div className="profile-card">

        <h2>{savedUser.name}</h2>

        <p>{savedUser.email}</p>

        <p>{savedUser.mobile}</p>

        <div className="chips">
          {savedCategories.map((item, index) => (
            <span key={index}>{item}</span>
          ))}
        </div>

        <button
          className="movie-btn"
          onClick={() => navigate("/movies")}
        >
          Browse Movies
        </button>

      </div>

      {/* Weather */}
      <WeatherWidget />

      {/* Timer */}
      <TimerWidget />

      {/* Notes */}
      <NotesWidget />

      {/* News */}
      <NewsWidget />

    </div>
  );
}

export default Dashboard;