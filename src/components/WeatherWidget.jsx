import { useEffect, useState } from "react";
import { getWeather } from "../services/weatherApi";

function WeatherWidget() {
  const [weather, setWeather] = useState(null);

  useEffect(() => {
    async function loadWeather() {
      const data = await getWeather();
      setWeather(data);
    }

    loadWeather();
  }, []);

  if (!weather) {
    return (
      <div className="card">
        Loading Weather...
      </div>
    );
  }

  return (
    <div className="card">

      <h2>Weather</h2>

      <h3>{weather.name}</h3>

      <p>🌡 {weather.main.temp} °C</p>

      <p>💧 {weather.main.humidity}%</p>

      <p>🌬 {weather.wind.speed} km/h</p>

      <p>{weather.weather[0].description}</p>

    </div>
  );
}

export default WeatherWidget;