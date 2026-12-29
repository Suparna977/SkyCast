import "./SearchBar.css";
import { Search, LocateFixed } from "lucide-react";
import { useState, useEffect } from "react";

export default function SearchBar({
  selectedLocation,
  setSelectedLocation,
}) {
  const [query, setQuery] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  
  function handleUseMyLocation() {
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const currentLocation = {
          name: "My Location",
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
        };

        setSelectedLocation(currentLocation);
        setQuery("My Location");
        setSuggestions([]);

        console.log(currentLocation);
      },
      (error) => {
        console.error("Unable to retrieve location:", error.message);
      },
    );
  }
  function handleSearchChange(event) {
    setQuery(event.target.value);
    setSelectedLocation(null);
  }

  function handleLocationSelect(place) {
    setSelectedLocation(place);
    setQuery(place.name);
    setSuggestions([]);
  }

  async function searchLocations(signal) {
    try {
      const response = await fetch(
        `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(query.trim())}&count=5&language=en&format=json`,
        { signal },
      );

      if (!response.ok) {
        throw new Error("Failed to fetch locations");
      }

      const data = await response.json();

      if (data.results && data.results.length > 0) {
        setSuggestions(data.results);
        console.log(data.results);
      } else {
        setSuggestions([]);
      }
    } catch (error) {
      if (error.name === "AbortError") {
        return;
      }

      console.error("Error fetching locations:", error);
      setSuggestions([]);
    }
  }

  useEffect(() => {
    if (selectedLocation) {
      setSuggestions([]);
      return;
    }

    const controller = new AbortController();

    const timer = setTimeout(() => {
      if (query.trim().length >= 2) {
        searchLocations(controller.signal);
      } else {
        setSuggestions([]);
      }
    }, 500);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [query, selectedLocation]);

  return (
    <div className="search-container">
      <div className="search-row">
        <div className="search-field">
          <Search className="search-icon" />

          <input
            type="text"
            value={query}
            className="search-input"
            placeholder="Search for a location..."
            onChange={handleSearchChange}
            autoComplete="off"
          />
        </div>

        <button
          type="button"
          className="location-button"
          onClick={handleUseMyLocation}
        >
          <LocateFixed className="location-icon" />
          <span className="location-line">Use my location</span>
        </button>
      </div>

      {suggestions.length > 0 && (
        <div className="suggestions-dropdown">
          {suggestions.map((place) => (
            <button
              type="button"
              key={place.id}
              className="suggestion-item"
              onClick={() => handleLocationSelect(place)}
            >
              <span className="suggestion-name">{place.name}</span>
              <span className="suggestion-details">
                {[place.admin1, place.country].filter(Boolean).join(", ")}
              </span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
