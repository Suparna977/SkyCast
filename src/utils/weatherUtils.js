import {Sun,
  Cloud,
  CloudSun,
  CloudRain,
  Moon,
  CloudMoon,
  CloudMoonRain,
  CloudDrizzle,
  CloudSnow,
  CloudFog,
  CloudLightning,} from "lucide-react";

export function getWeatherCondition(code) {
  if (code === 0) return "Clear Sky";
  if (code === 1) return "Mainly Clear";
  if (code === 2) return "Partly Cloudy";
  if (code === 3) return "Overcast";
  if (code === 45 || code === 48) return "Fog";

  if (code >= 51 && code <= 57) return "Drizzle";
  if (code >= 61 && code <= 67) return "Rain";
  if (code >= 71 && code <= 77) return "Snow";
  if (code >= 80 && code <= 82) return "Rain Showers";
  if (code >= 85 && code <= 86) return "Snow Showers";
  if (code >= 95 && code <= 99) return "Thunderstorm";

  return "Unknown";
}

export function getWeatherIcon(code, isDay = 1) {
  if (code === 0) {
    return isDay ? Sun : Moon;
  }

  if (code === 1 || code === 2) {
    return isDay ? CloudSun : CloudMoon;
  }

  if (code === 3) {
    return Cloud;
  }

  if (code === 45 || code === 48) {
    return CloudFog;
  }

  if (code >= 51 && code <= 57) {
    return CloudDrizzle;
  }

  if (code >= 61 && code <= 67) {
    return isDay ? CloudRain : CloudMoonRain;
  }

  if (code >= 71 && code <= 77) {
    return CloudSnow;
  }

  if (code >= 80 && code <= 82) {
    return CloudRain;
  }

  if (code >= 85 && code <= 86) {
    return CloudSnow;
  }

  if (code >= 95 && code <= 99) {
    return CloudLightning;
  }

  return Cloud;
}