import { useState } from "react";
import { SearchBar } from "./components/SearchBar";
import { WeatherCard } from "./components/WeatherCard";
import { StatusMessage } from "./components/StatusMessage";
import { fetchWeatherByCity } from "./services/weatherService";
import "./App.css";

export function App() {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSearch(city) {
    setLoading(true);
    setError("");

    try {
      const data = await fetchWeatherByCity(city);
      setWeather(data);
    } catch (err) {
      setWeather(null);
      setError(err.message || "Ocorreu um erro inesperado.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="app-container">
      <h1>Previsão do Tempo</h1>
      <SearchBar onSearch={handleSearch} isLoading={loading} />
      <StatusMessage loading={loading} error={error} hasData={Boolean(weather)} />
      <WeatherCard weather={weather} />
    </main>
  );
}

export default App;