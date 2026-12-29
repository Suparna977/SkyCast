import "./HighlightsCard.css";
import { Wind, Droplet, Sun, Eye } from "lucide-react";

export default function HighlightsCard({ weatherData }) {
  if (!weatherData?.current) {
    return <section className="card highlights-card">Loading highlights...</section>;
  }

  const current = weatherData.current;

  return (
    <section className="card highlights-card">
      <h3 className="highlights-title">Today's Highlights</h3>

      <div className="highlights-grid">

        {/* Wind Speed */}
        <div className="highlight-item">
          <Wind className="highlight-icon wind-icon" />
          <span className="highlight-label">Wind Speed</span>
          <strong>{current.wind_speed_10m} km/h</strong>
        </div>

        {/* Humidity */}
        <div className="highlight-item">
          <Droplet className="highlight-icon humidity-icon" />
          <span className="highlight-label">Humidity</span>
          <strong>{current.relative_humidity_2m}%</strong>
        </div>

        {/* UV Index */}
        <div className="highlight-item">
          <Sun className="highlight-icon uv-icon" />
          <span className="highlight-label">UV Index</span>
          <strong>
            {current.uv_index} ({getUVLevel(current.uv_index)})
          </strong>
        </div>

        {/* Visibility */}
        <div className="highlight-item">
          <Eye className="highlight-icon visibility-icon" />
          <span className="highlight-label">Visibility</span>
          <strong>{(current.visibility / 1000).toFixed(1)} km</strong>
        </div>

      </div>
    </section>
  );
}

function getUVLevel(uv) {
  if (uv <= 2) return "Low";
  if (uv <= 5) return "Moderate";
  if (uv <= 7) return "High";
  if (uv <= 10) return "Very High";
  return "Extreme";
}