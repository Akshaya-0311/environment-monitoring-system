
import { useState } from "react";
import "./App.css";

function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");


  const searchWeather = async () => {
    if (!city.trim()) {
      setError("Please enter a city name");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const response = await fetch(
        `http://localhost:5000/api/weather?city=${encodeURIComponent(city)}`
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Unable to fetch weather");
      }

      setWeather(data.weather);
    } catch (err) {
      setError(err.message);
      setWeather(null);
    } finally {
      setLoading(false);
    }
  };


  return (
    <div className="app">
      <header className="header">
        <h1>Environment Monitor</h1>
        <p>Real-time environmental conditions</p>
      </header>

      <main className="dashboard">
        <div className="search-section">
          <input
            type="text"
            placeholder="Enter city name..."
            value={city}
            onChange={(e) => setCity(e.target.value)}
          />

          <button
            type="button"
            onClick={searchWeather}
            disabled={loading}
          >
            {loading ? "Loading..." : "Search"}
          </button>
        </div>
        {error && <p className="error">{error}</p>}

        {weather && (
          <section className="weather-grid">
            <div className="weather-card">
              <h3>Temperature</h3>
              <p>{weather.temperature_2m} °C</p>
            </div>

            <div className="weather-card">
              <h3>Humidity</h3>
              <p>{weather.relative_humidity_2m} %</p>
            </div>

            <div className="weather-card">
              <h3>Wind Speed</h3>
              <p>{weather.wind_speed_10m} km/h</p>
            </div>

            <div className="weather-card">
              <h3>Wind Direction</h3>
              <p>{weather.wind_direction_10m} °</p>
            </div>
          </section>
        )}
      </main>
    </div>
  );
}

export default App;

