
import "./HourlyForecastCard.css";
import { getWeatherIcon } from "../../utils/weatherUtils";

export default function HourlyForecastCard({ weatherData }) {
  const temperatures =
    weatherData?.hourly?.temperature_2m?.slice(0, 12) || [];

  // Calculate chart points
  const points = temperatures.map((temperature, index) => {
    const x = (index / Math.max(temperatures.length - 1, 1)) * 600;

    return {
      x,
      temperature,
    };
  });

  // Normalize temperatures into SVG vertical coordinates
  const minTemp = Math.min(...temperatures);
  const maxTemp = Math.max(...temperatures);
  const tempRange = maxTemp - minTemp || 1;

  const chartPoints = points.map((point) => ({
    x: point.x,
    y: 65 - ((point.temperature - minTemp) / tempRange) * 50,
  }));

  // Create SVG path
  const linePath = chartPoints
    .map((point, index) =>
      `${index === 0 ? "M" : "L"} ${point.x} ${point.y}`
    )
    .join(" ");

  return (
    <section className="card hourly-card">
      <div className="card-heading">
        <span className="heading-mark clock-mark" />
        <span className="heading-placeholder">Hourly Forecast</span>
        <span className="heading-action">Next 12 Hours</span>
      </div>

      <div className="hourly-items">
        {weatherData?.hourly?.time?.slice(0, 12).map((time, index) => {
          const weatherCode = weatherData.hourly.weather_code[index];

          const Icon = getWeatherIcon(
            weatherCode,
            weatherData.hourly.is_day[index]
          );

          const iconClass =
            weatherCode === 0
              ? "sunny"
              : weatherCode <= 3
              ? "cloudy"
              : "rainy";

          return (
            <div key={index} className="hourly-item">
              <div className="hourly-time">
                {new Date(time).toLocaleTimeString("en-US", {
                  hour: "numeric",
                  hour12: true,
                })}
              </div>

              <div className="hourly-icon">
                <Icon className={`hourly-weather-icon ${iconClass}`} />
              </div>

              <div className="hourly-temp">
                {weatherData.hourly.temperature_2m[index]}°C
              </div>
            </div>
          );
        })}
      </div>

      <div className="hourly-chart">
        {chartPoints.length > 1 && (
          <svg
            viewBox="0 0 600 80"
            width="100%"
            height="80"
            preserveAspectRatio="none"
          >
            <path
              d={linePath}
              fill="none"
              stroke="#347fe2"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {chartPoints.map((point, index) => (
              <circle
                key={index}
                cx={point.x}
                cy={point.y}
                r="3.5"
                fill="#347fe2"
              />
            ))}
          </svg>
        )}
      </div>
    </section>
  );
}
