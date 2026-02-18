import { createContext, useState, useEffect, useCallback } from 'react';
import { getCurrentWeather, getForecast } from '../services/weatherService';

// Storage keys for persistence
const HISTORY_KEY = 'weather_search_history';
const THEME_KEY = 'weather_app_theme';
const UNIT_KEY = 'weather_app_unit';

// Load from localStorage with fallbacks
const loadHistory = () => {
  try {
    const stored = localStorage.getItem(HISTORY_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch {
    return [];
  }
};

const loadTheme = () => {
  try {
    const stored = localStorage.getItem(THEME_KEY);
    if (stored) return stored;
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  } catch {
    return 'light';
  }
};

const loadUnit = () => {
  try {
    const stored = localStorage.getItem(UNIT_KEY);
    return stored || 'metric';
  } catch {
    return 'metric';
  }
};

export const WeatherContext = createContext(null);

export function WeatherProvider({ children }) {
  const [currentWeather, setCurrentWeather] = useState(null);
  const [forecast, setForecast] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [searchHistory, setSearchHistory] = useState(loadHistory);
  const [theme, setThemeState] = useState(loadTheme);
  const [unit, setUnitState] = useState(loadUnit);
  const [lastSearchedCity, setLastSearchedCity] = useState(null);

  const unitType = unit === 'metric' ? 'metric' : 'imperial';
  const tempSymbol = unit === 'metric' ? '°C' : '°F';

  // Persist theme and apply to document
  useEffect(() => {
    document.documentElement.classList.remove('light', 'dark');
    document.documentElement.classList.add(theme);
    localStorage.setItem(THEME_KEY, theme);
  }, [theme]);

  useEffect(() => {
    localStorage.setItem(UNIT_KEY, unit);
  }, [unit]);

  // Refetch weather when unit changes (if we have a city)
  const fetchWeatherRef = useCallback(
    async (city) => {
      if (!city?.trim()) return;
      setLoading(true);
      setError(null);
      try {
        const [current, forecastData] = await Promise.all([
          getCurrentWeather(city, unit === 'metric' ? 'metric' : 'imperial'),
          getForecast(),
        ]);
        setCurrentWeather(current);
        setForecast(forecastData);
      } catch (err) {
        const message =
          err.response?.status === 404
            ? `City "${city}" not found.`
            : err.response?.data?.message || err.message || 'Failed to fetch weather data.';
        setError(message);
        setCurrentWeather(null);
        setForecast(null);
      } finally {
        setLoading(false);
      }
    },
    [unit]
  );

  // Refetch with new unit when user toggles °C/°F
  useEffect(() => {
    if (lastSearchedCity) {
      fetchWeatherRef(lastSearchedCity);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps -- only refetch when unit changes
  }, [unit]);

  useEffect(() => {
    localStorage.setItem(HISTORY_KEY, JSON.stringify(searchHistory));
  }, [searchHistory]);

  const addToHistory = useCallback((city) => {
    const trimmed = city.trim();
    if (!trimmed) return;

    setSearchHistory((prev) => {
      const filtered = prev.filter((c) => c.toLowerCase() !== trimmed.toLowerCase());
      return [trimmed, ...filtered].slice(0, 10);
    });
  }, []);

  const fetchWeather = useCallback(
    async (city) => {
      if (!city?.trim()) return;

      setLoading(true);
      setError(null);

      try {
        const [current, forecastData] = await Promise.all([
          getCurrentWeather(city, unitType),
          getForecast(),
        ]);

        setCurrentWeather(current);
        setForecast(forecastData);
        setLastSearchedCity(city.trim());
        addToHistory(city.trim());
      } catch (err) {
        const message =
          err.response?.status === 404
            ? `City "${city}" not found. Please check the spelling.`
            : err.response?.data?.message || err.message || 'Failed to fetch weather data.';
        setError(message);
        setCurrentWeather(null);
        setForecast(null);
      } finally {
        setLoading(false);
      }
    },
    [unitType, addToHistory]
  );

  const setTheme = useCallback((newTheme) => {
    setThemeState((prev) => {
      const next = newTheme === 'dark' ? 'dark' : 'light';
      return next;
    });
  }, []);

  const toggleTheme = useCallback(() => {
    setThemeState((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  const setUnit = useCallback((newUnit) => {
    setUnitState(newUnit === 'imperial' ? 'imperial' : 'metric');
  }, []);

  const toggleUnit = useCallback(() => {
    setUnitState((prev) => (prev === 'metric' ? 'imperial' : 'metric'));
  }, []);

  const clearError = useCallback(() => setError(null), []);

  const clearHistory = useCallback(() => setSearchHistory([]), []);

  const value = {
    currentWeather,
    forecast,
    loading,
    error,
    searchHistory,
    theme,
    unit,
    tempSymbol,
    fetchWeather,
    addToHistory,
    setTheme,
    toggleTheme,
    setUnit,
    toggleUnit,
    clearError,
    clearHistory,
  };

  return <WeatherContext.Provider value={value}>{children}</WeatherContext.Provider>;
}
