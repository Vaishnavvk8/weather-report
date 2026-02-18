import { useWeather } from '../hooks/useWeather';

/**
 * Search history list - click to reload weather for that city
 */
export default function WeatherHistory() {
  const { searchHistory, fetchWeather, clearHistory } = useWeather();

  if (searchHistory.length === 0) return null;

  return (
    <section
      className="rounded-2xl bg-white/80 dark:bg-slate-800/80 backdrop-blur border border-slate-200/50 dark:border-slate-700/50 p-4 shadow"
      aria-labelledby="history-heading"
    >
      <div className="flex items-center justify-between mb-3">
        <h2
          id="history-heading"
          className="text-sm font-semibold text-slate-700 dark:text-slate-300"
        >
          Recent Searches
        </h2>
        <button
          onClick={clearHistory}
          className="text-xs text-slate-500 hover:text-red-600 dark:hover:text-red-400 transition-colors"
        >
          Clear
        </button>
      </div>

      <ul className="space-y-2 max-h-48 overflow-y-auto">
        {searchHistory.map((city) => (
          <li key={city}>
            <button
              onClick={() => fetchWeather(city)}
              className="w-full text-left px-3 py-2 rounded-lg bg-slate-50 dark:bg-slate-700/50 hover:bg-amber-50 dark:hover:bg-amber-900/20 text-slate-800 dark:text-slate-200 text-sm transition-colors"
            >
              {city}
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}
