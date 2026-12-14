import { useState } from "react";

function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState(null);
  const [unit, setUnit] = useState("C");

  async function handleSearch() {
    const geoRes = await fetch(
      `https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1`
    );
    const geoData = await geoRes.json();
    const place = geoData.results[0];

    const weatherRes = await fetch(
      `https://api.open-meteo.com/v1/forecast?latitude=${place.latitude}&longitude=${place.longitude}&current=temperature_2m&daily=temperature_2m_max,temperature_2m_min&forecast_days=5&timezone=auto`
    );
    const weatherData = await weatherRes.json();
    setWeather(weatherData.current);
    setForecast(weatherData.daily);
  }

  function toDisplay(celsius) {
    if (unit === "F") {
      return Math.round(celsius * 9 / 5 + 32);
    } else {
      return celsius;
    }
  }

  return (
    <div>
      <div className="clouds">
        <span className="cloud cloud1"></span>
        <span className="cloud cloud2"></span>
        <span className="cloud cloud3"></span>
      </div>

      <h1>Weather App</h1>
      <input
        type="text"
        placeholder="Type your city"
        value={city}
        onChange={(e) => setCity(e.target.value)}
      />
      <button onClick={handleSearch}>Search</button>
      <button onClick={() => setUnit(unit === "C" ? "F" : "C")}>
        Switch to {unit === "C" ? "°F" : "°C"}
      </button>

      <p>You have typed: {city}</p>

      {weather && (
        <p>Temperature: {toDisplay(weather.temperature_2m)} °{unit}</p>
      )}

      {forecast && (
        <div>
          <h2>5-day forecast</h2>
          {forecast.time.map((day, index) => (
            <div key={day} className="forecast-day">
              {day}: High {toDisplay(forecast.temperature_2m_max[index])} °{unit},
              Low {toDisplay(forecast.temperature_2m_min[index])} °{unit}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default App;