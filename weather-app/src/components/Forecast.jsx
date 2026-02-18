import { useMemo } from 'react';
import { useWeather } from '../hooks/useWeather';
import { formatDate } from '../utils/formatDate';

const ICON_BASE = 'https://openweathermap.org/img/wn';

/**
 * Groups forecast list entries by day and picks noon or nearest slot for display
 */
function getDailyForecasts(list) {
  const byDate = {};

  list.forEach((item) => {
    const date = item.dt_txt.split(' ')[0];
    if (!byDate[date]) {
      byDate[date] = [];
    }
    byDate[date].push(item);
  });

  return Object.keys(byDate)
    .slice(0, 5)
    .map((date) => {
      const items = byDate[date];
      const temps = items.map((i) => i.main.temp);
      const min = Math.min(...temps);
      const max = Math.max(...temps);
      const noon = items.find((i) => i.dt_txt.includes('12:00:00')) || items[Math.floor(items.length / 2)];
      const weather = noon.weather[0];

      return {
        date,
        timestamp: items[0].dt,
        min,
        max,
        description: weather.description,
        icon: weather.icon,
      };
    });
}

/**
 * 5-day forecast cards
 */
export default function Forecast() {
  const { forecast, tempSymbol } = useWeather();

  const dailyForecasts = useMemo(() => {
    if (!forecast?.list) return [];
    return getDailyForecasts(forecast.list);
  }, [forecast]);

  if (!forecast || dailyForecasts.length === 0) return null;

  return (
    <section
      className="space-y-4"
      aria-labelledby="forecast-heading"
    >
      <h2
        id="forecast-heading"
        className="text-lg font-semibold text-slate-900 dark:text-white"
      >
        5-Day Forecast
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {dailyForecasts.map((day) => (
          <article
            key={day.date}
            className="rounded-xl bg-white/80 dark:bg-slate-800/80 backdrop-blur border border-slate-200/50 dark:border-slate-700/50 p-4 shadow animate-fade-in"
          >
            <p className="text-sm font-medium text-slate-600 dark:text-slate-400 mb-2">
              {formatDate(day.timestamp)}
            </p>
            <img
              src={`${ICON_BASE}/${day.icon}@2x.png`}
              alt={day.description}
              className="w-12 h-12 mx-auto my-2"
            />
            <p className="text-xs text-slate-500 dark:text-slate-400 capitalize text-center mb-2">
              {day.description}
            </p>
            <div className="flex justify-between text-sm">
              <span className="text-slate-600 dark:text-slate-300">
                Min: {Math.round(day.min)}
                {tempSymbol}
              </span>
              <span className="text-slate-900 dark:text-white font-medium">
                Max: {Math.round(day.max)}
                {tempSymbol}
              </span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
