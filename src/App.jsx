import { useState, useEffect } from "react";
import Header from "./components/Header/Header";
import SearchBar from "./components/SearchBar/SearchBar";
import CurrentWeatherCard from "./components/CurrentWeatherCard/CurrentWeatherCard";
import HourlyForecastCard from "./components/HourlyForecastCard/HourlyForecastCard";
import WeeklyForecastCard from "./components/WeeklyForecastCard/WeeklyForecastCard";
import HighlightsCard from "./components/HighlightsCard/HighlightsCard";
import SunriseSunsetCard from "./components/SunriseSunsetCard/SunriseSunsetCard";
import AirQualityCard from "./components/AirQualityCard/AirQualityCard";
import "./App.css";

export default function App() {
  const [airQualityData, setAirQualityData] = useState(null);
  const [selectedLocation, setSelectedLocation] = useState({
    name: "Chandigarh",
    country: "India",
    latitude: 30.7333,
    longitude: 76.7794,
  });
  const [weatherData, setWeatherData] = useState(null);
  useEffect(() => {
    if (!selectedLocation) return;

    async function fetchWeather() {
      try {
        const response = await fetch(
          `https://api.open-meteo.com/v1/forecast?latitude=${selectedLocation.latitude}&longitude=${selectedLocation.longitude}&current=temperature_2m,apparent_temperature,weather_code,wind_speed_10m,relative_humidity_2m,uv_index,visibility&hourly=temperature_2m,weather_code,is_day&daily=weather_code,temperature_2m_max,temperature_2m_min,sunrise,sunset&timezone=auto`,
        );
        const data = await response.json();

        console.log("Request URL:", response.url);
        console.log("API response:", data);

        if (!response.ok) {
          throw new Error(data.reason || "Failed to fetch weather");
        }

        if (!response.ok) {
          throw new Error(data.reason || "Failed to fetch weather");
        }

        setWeatherData({
          current: data.current,
          hourly: data.hourly,
          daily: data.daily,
        });
      } catch (error) {
        console.error(error);
      }
    }

    fetchWeather();
  }, [selectedLocation]);
  useEffect(() => {
    if (!selectedLocation) return;

    async function fetchAirQuality() {
      try {
        const response = await fetch(
          `https://air-quality-api.open-meteo.com/v1/air-quality?latitude=${selectedLocation.latitude}&longitude=${selectedLocation.longitude}&current=us_aqi,pm2_5,pm10&timezone=auto`,
        );

        if (!response.ok) {
          throw new Error("Failed to fetch air quality data");
        }

        const data = await response.json();

        setAirQualityData(data.current);
      } catch (error) {
        console.error("Air quality API error:", error);
      }
    }

    fetchAirQuality();
  }, [selectedLocation]);
  return (
    <div className="app-shell">
      <Header />
      <main className="dashboard">
        <SearchBar
          selectedLocation={selectedLocation}
          setSelectedLocation={setSelectedLocation}
        />
        <section className="dashboard-grid">
          <div className="dashboard-main">
            <CurrentWeatherCard
              selectedLocation={selectedLocation}
              setSelectedLocation={setSelectedLocation}
              weatherData={weatherData}
            />
            <HourlyForecastCard weatherData={weatherData} />
            <WeeklyForecastCard weatherData={weatherData} />
          </div>
          <aside className="dashboard-side">
            <HighlightsCard weatherData={weatherData} />
            <SunriseSunsetCard weatherData={weatherData} />
            <AirQualityCard airQualityData={airQualityData}/>
          </aside>
        </section>
      </main>
    </div>
  );
}
