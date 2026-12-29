
import "./AirQualityCard.css";
import { Leaf } from "lucide-react";

function getAQILevel(aqi) {
  if (aqi <= 50) return "Good";
  if (aqi <= 100) return "Moderate";
  if (aqi <= 150) return "Unhealthy for Sensitive Groups";
  if (aqi <= 200) return "Unhealthy";
  if (aqi <= 300) return "Very Unhealthy";
  return "Hazardous";
}

function getAQIMessage(aqi) {
  if (aqi <= 50) return "Air quality is good.";
  if (aqi <= 100) return "Air quality is acceptable for most people.";
  if (aqi <= 150) return "Sensitive groups may experience health effects.";
  if (aqi <= 200) return "Some people may experience health effects.";
  if (aqi <= 300) return "Health alert: everyone may be affected.";
  return "Health warning: avoid outdoor exposure.";
}

export default function AirQualityCard({ airQualityData }) {
  if (!airQualityData) {
    return <section className="card air-quality-card">Loading air quality...</section>;
  }

  const aqi = Math.round(airQualityData.us_aqi);
  const aqiPosition = Math.min(Math.max((aqi / 500) * 100, 0), 100);

  return (
    <section className="card air-quality-card">
      <div className="air-quality-heading">
        <div className="air-title">
          <Leaf className="air-leaf-icon" />
          <h3>Air Quality</h3>
        </div>

        <span className="aqi-badge">US AQI</span>
      </div>

      <div className="aqi-content">
        <div className={`aqi-score aqi-score-${aqi <= 50 ? "good" : aqi <= 100 ? "moderate" : aqi <= 150 ? "sensitive" : aqi <= 200 ? "unhealthy" : "hazardous"}`}>
          {aqi}
        </div>

        <div className="aqi-info">
          <strong>{getAQILevel(aqi)}</strong>
          <p>{getAQIMessage(aqi)}</p>
        </div>
      </div>

      <div className="aqi-scale">
        <div className="aqi-gradient" />
        <div
          className="aqi-indicator"
          style={{ left: `${aqiPosition}%` }}
        />
      </div>
    </section>
  );
}
