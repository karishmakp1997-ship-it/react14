import React, { useState, useEffect } from "react";

const WeatherApp = () => {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [unit, setUnit] = useState("metric");

  const apiKey = "YOUR_OPENWEATHERMAP_API_KEY"; // Replace with your API key

  const fetchWeather = async () => {
    if (!city.trim()) return;
    setLoading(true);
    try {
      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=${unit}&appid=${apiKey}`
      );
      const data = await res.json();
      setWeather(data);
    } catch (err) {
      alert("Error fetching weather");
    }
    setLoading(false);
  };

  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(async (pos) => {
        const lat = pos.coords.latitude;
        const lon = pos.coords.longitude;
        setLoading(true);
        try {
          const res = await fetch(
            `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=${unit}&appid=${apiKey}`
          );
          const data = await res.json();
          setWeather(data);
        } catch {
          alert("Error fetching location weather");
        }
        setLoading(false);
      });
    }
  }, [unit]);

  return (
    <div className="project">
      <h3>Main Project 3: Weather App</h3>
      <input
        type="text"
        placeholder="City"
        value={city}
        onChange={(e) => setCity(e.target.value)}
      />
      <button onClick={fetchWeather}>Search</button>
      <button onClick={() => setUnit(unit === "metric" ? "imperial" : "metric")}>
        Toggle °C/°F
      </button>
      {loading && <p>Loading...</p>}
      {weather && (
        <div>
          <p>City: {weather.name}</p>
          <p>Temp: {weather.main.temp} {unit === "metric" ? "°C" : "°F"}</p>
          <p>Humidity: {weather.main.humidity}%</p>
        </div>
      )}
    </div>
  );
};

export default WeatherApp;
