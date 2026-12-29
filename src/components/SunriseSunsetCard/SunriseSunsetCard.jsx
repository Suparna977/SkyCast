
import "./SunriseSunsetCard.css";
import { Sunrise } from "lucide-react";

export default function SunriseSunsetCard({ weatherData }) {
  if (!weatherData?.daily) {
    return (
      <section className="card sun-card">
        Loading sunrise and sunset...
      </section>
    );
  }

  const sunrise = weatherData.daily.sunrise[0];
  const sunset = weatherData.daily.sunset[0];

  const formatTime = (time) => {
    return new Date(time).toLocaleTimeString("en-US", {
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    });
  };

  return (
    <section className="card sun-card">
      <div className="sun-card-heading">
        <Sunrise className="sun-heading-icon" />
        <span className="sun-heading-line">
          Sunrise &amp; Sunset
        </span>
      </div>

      <div className="sun-arc-wrap">
        <svg
          className="sun-arc"
          viewBox="0 0 420 135"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path d="M25 116 Q210 -55 395 116" className="sun-arc-line" />

          <circle cx="25" cy="116" r="4" className="sun-endpoint" />
          <circle cx="395" cy="116" r="4" className="sun-endpoint" />
          <circle cx="210" cy="14" r="9" className="sun-middle" />
        </svg>

        <div className="sun-horizon" />
      </div>

      <div className="sun-times">
        <div className="sun-time-group">
          <span className="sun-time-line">Sunrise</span>
          <span className="sun-time-value">{formatTime(sunrise)}</span>
        </div>

        <div className="sun-time-group">
          <span className="sun-time-line">Sunset</span>
          <span className="sun-time-value">{formatTime(sunset)}</span>
        </div>
      </div>
    </section>
  );
}
