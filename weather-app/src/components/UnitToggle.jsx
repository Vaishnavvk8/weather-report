import { useWeather } from '../hooks/useWeather';

/**
 * Toggle between Celsius and Fahrenheit
 */
export default function UnitToggle() {
  const { unit, setUnit } = useWeather();
  const isMetric = unit === 'metric';

  return (
    <div className="flex rounded-xl overflow-hidden border border-slate-200 dark:border-slate-600">
      <button
        onClick={() => setUnit('metric')}
        className={`px-4 py-2 text-sm font-medium transition-colors ${
          isMetric
            ? 'bg-amber-500 text-white'
            : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700'
        }`}
        aria-pressed={isMetric}
      >
        °C
      </button>
      <button
        onClick={() => setUnit('imperial')}
        className={`px-4 py-2 text-sm font-medium transition-colors ${
          !isMetric
            ? 'bg-amber-500 text-white'
            : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700'
        }`}
        aria-pressed={!isMetric}
      >
        °F
      </button>
    </div>
  );
}
