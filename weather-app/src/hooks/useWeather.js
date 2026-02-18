import { useContext } from 'react';
import { WeatherContext } from '../context/WeatherContext';

/**
 * Custom hook to access weather context
 * @returns {Object} Weather context value
 * @throws {Error} When used outside WeatherProvider
 */
export const useWeather = () => {
  const context = useContext(WeatherContext);

  if (!context) {
    throw new Error('useWeather must be used within a WeatherProvider');
  }

  return context;
};
