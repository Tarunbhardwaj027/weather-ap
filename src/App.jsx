import { useState } from "react";
import { useWeatherData } from "./hooks/useWeatherData";
import SearchBar from "./components/SearchBar";
import WeatherDisplay from "./components/WeatherDisplay";

function App() {
  const [city, setCity] = useState("");
  const API_KEY = "7e6f9b9c9e5f2b6d7a6e2116411a9e3e";
  const url = city
    ? `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
    : "";

  const { data, loading, error } = useWeatherData(url);

  return (
    <div>
      <SearchBar onSearch={setCity} />
      <WeatherDisplay data={data} loading={loading} error={error} />
    </div>
  );
}

export default App;
