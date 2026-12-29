import "./CurrentWeatherCard.css";
import { getFormattedDate } from "../../utils/dateUtils.js";
import { MapPin } from "lucide-react";
import { getWeatherCondition } from "../../utils/weatherUtils";

export default function CurrentWeatherCard({
  selectedLocation,
  setSelectedLocation,
  weatherData,
}) {
  if (!weatherData || !selectedLocation) {
    return <div>Loading weather...</div>;
  }

  return (
    <section className="card current-weather-card">
      <div className="weather-background">
        <svg
          viewBox="0 0 800 250"
          preserveAspectRatio="xMidYMid slice"
          className="weather-art"
        >
          <defs>
            <linearGradient id="cloudGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0.6" />
              <stop offset="100%" stopColor="#ffffff" stopOpacity="0.1" />
            </linearGradient>
          </defs>

          {/* Soft sunlight glow */}
          <circle cx="690" cy="45" r="115" fill="#fff5c4" opacity="0.12" />

          {/* Sun */}
          <circle cx="690" cy="45" r="72" fill="#ffe5a0" opacity="0.65" />

          {/* Large cloud */}
          <path
            d="M500 145
         C480 110 525 85 550 110
         C560 65 630 55 655 105
         C685 75 740 95 740 130
         C790 115 820 155 800 185
         L510 185
         C475 185 470 155 500 145 Z"
            fill="url(#cloudGradient)"
          />

          {/* Small cloud */}
          <path
            d="M575 195
         C550 165 590 140 615 155
         C640 115 700 130 710 165
         C745 145 780 175 775 210
         L575 210 Z"
            fill="#ffffff"
            opacity="0.22"
          />
        </svg>
      </div>
      <div className="current-weather-content">
        <div className="current-weather-left">
          <div className="current-location">
            <MapPin className="location-icon" />
            {selectedLocation.name}, {selectedLocation.country}
          </div>

          <div className="current-date">{getFormattedDate()}</div>

          <div className="current-temp-row">
            <div className="current-temperature">
              <h1>{weatherData.current.temperature_2m}°C</h1>
            </div>

            <div className="current-condition">
              <h3>{getWeatherCondition(weatherData.current.weather_code)}</h3>
              <p>Feels like {weatherData.current.apparent_temperature}°C</p>
            </div>
          </div>

          <div className="high-low">
            <span className="high-low-line">
              H: {weatherData.daily.temperature_2m_max[0]}°C
            </span>
            <span className="high-low-line">
              L: {weatherData.daily.temperature_2m_min[0]}°C
            </span>
          </div>
        </div>

        <div className="weather-art">
          <span className="weather-sun" />
          <span className="weather-cloud" />
        </div>
      </div>
    </section>
  );
}
