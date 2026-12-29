import "./WeeklyForecastCard.css";
import {Calendar} from "lucide-react";
import { getWeatherIcon,getWeatherCondition } from "../../utils/weatherUtils";
export default function WeeklyForecastCard({ weatherData }) {
  return (
    <section className="card weekly-card">
      <div className="card-heading">
        <Calendar className="heading-mark calendar-mark" />
        <span className="heading-placeholder " >7-Day Forecast</span>
      </div>
      <div className="weekly-rows">
        {weatherData?.daily?.time?.slice(0,7).map((date, index) => {
          const weatherCode = weatherData.daily.weather_code[index];
          const Icon = getWeatherIcon(weatherCode, 1);
          const iconClass =
            weatherCode === 0
              ? "sunny"
              : weatherCode <= 3
              ? "cloudy"
              : "rainy";

          const maxTemp = Math.round(weatherData.daily.temperature_2m_max[index]);
          const minTemp = Math.round(weatherData.daily.temperature_2m_min[index]);
          return(
            <div className="weekly-row" key={index}>
            <span className="weekly-day " >
              {new Date(date).toLocaleDateString("en-US", {
                weekday: "short",
              })}
            </span>
            <span className="weekly-date " >
              {new Date(date).toLocaleDateString("en-US", {
                month: "short",
                day:"2-digit",
              })}
            </span>
            <Icon className={`weekly-weather-icon ${iconClass}`} />
            <span className="weekly-condition" >
              {getWeatherCondition(weatherCode)}
            </span>
            <span className="weekly-temperatures" >
              {minTemp}°C/{maxTemp}°C
            </span>
          </div>
          )
        })}
      </div>
    </section>
  );
}