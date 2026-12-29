import "./Header.css";
import { Cloud, Sun, CircleUserRound, Bookmark } from "lucide-react";
import { useState } from "react";
export default function Header() {
  const [activeTab, setActiveTab] = useState("Overview");
  return (
    <header className="topbar">
      <div className="topbar-inner">
        <div className="brand-mark">
          <div className="brand-icon">
            <Sun className="sun-icon" aria-hidden="true" />
            <Cloud className="cloud-icon" aria-hidden="true" />
          </div>
          <span className="brand-word">SkyCast</span>
        </div>
        
<nav className="topbar-nav">
  <button
    className={`nav-link ${activeTab === "Overview" ? "active" : ""}`}
    onClick={() => setActiveTab("Overview")}
  >
    Overview
  </button>

  <button
    className={`nav-link ${activeTab === "Forecast" ? "active" : ""}`}
    onClick={() => setActiveTab("Forecast")}
  >
    Forecast
  </button>

  <button
    className={`nav-link saved-link ${activeTab === "Saved Cities" ? "active" : ""}`}
    onClick={() => setActiveTab("Saved Cities")}
  >
    <Bookmark className="nav-bookmark" />
    Saved Cities
  </button>
</nav>

        <div className="profile-icon">
          <CircleUserRound className="profile-icon-svg" aria-hidden="true" />
        </div>
      </div>
    </header>
  );
}
