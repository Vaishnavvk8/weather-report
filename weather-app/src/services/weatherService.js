import axios from 'axios';

// Weatherstack API (free tier: current weather only)
const CURRENT_WEATHER_URL = 'https://api.weatherstack.com/current';

/**
 * Fetches current weather data for a city (Weatherstack API)
 * Transforms response to OpenWeatherMap-like shape for component compatibility
 * @param {string} city - City name to search
 * @param {string} unit - 'metric' for °C or 'imperial' for °F
 * @returns {Promise<Object>} Current weather data (transformed)
 */
export const getCurrentWeather = async (city, unit = 'metric') => {
  const apiKey = import.meta.env.VITE_WEATHER_API_KEY;

  if (!apiKey) {
    throw new Error('API key is not configured. Please add VITE_WEATHER_API_KEY to your .env file.');
  }

  const units = unit === 'imperial' ? 'f' : 'm';

  const params = {
    access_key: apiKey,
    query: city,
    units,
  };

  const response = await axios.get(CURRENT_WEATHER_URL, { params });

  if (response.data?.success === false) {
    const err = new Error(response.data?.error?.info || 'API request failed');
    err.response = { status: response.data?.error?.code === 601 ? 404 : 500 };
    throw err;
  }

  const { location, current } = response.data;

  // Transform to OpenWeatherMap-like shape
  return {
    name: location?.name || city,
    sys: {
      sunrise: current?.astro?.sunrise ?? 'N/A',
      sunset: current?.astro?.sunset ?? 'N/A',
    },
    main: {
      temp: current?.temperature ?? 0,
      feels_like: current?.feelslike ?? 0,
      humidity: current?.humidity ?? 0,
      pressure: current?.pressure ?? 0,
    },
    wind: {
      speed: units === 'm' ? (current?.wind_speed ?? 0) / 3.6 : (current?.wind_speed ?? 0),
    },
    visibility: current?.visibility != null ? current.visibility * 1000 : 10000,
    weather: [
      {
        description: current?.weather_descriptions?.[0] ?? 'Unknown',
        icon: current?.weather_icons?.[0] || null,
        iconUrl: current?.weather_icons?.[0],
      },
    ],
  };
};

/**
 * Fetches 5-day forecast. Weatherstack free tier does not include forecast.
 * Returns null so the Forecast component will not render.
 */
export const getForecast = async () => {
  return null;
};
