import { useState } from "react";



function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);

async function handleSearch() {
  const geoRes  = await fetch (
        `https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1`

  );
  const geoData = await geoRes.json();
  const place = geoData.results[0];
   
  const weatherRes = await fetch (
        `https://api.open-meteo.com/v1/forecast?latitude=${place.latitude}&longitude=${place.longitude}&current=temperature_2m`

  );

  const weatherData = await weatherRes.json();
  setWeather(weatherData.current);



}


  return (
    <div>
      <h1>Weather App</h1>
      <input
        type="text"
        placeholder="Type your city"
        value={city}
        onChange={(e) => setCity(e.target.value)}
      />
      <button onClick={handleSearch}>Search</button>
      <p>You have typed: {city}</p>
      {weather && (
  <p>Temperature: {weather.temperature_2m} °C</p>
)}
    </div>
  );
}

export default App;