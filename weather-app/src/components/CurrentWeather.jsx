import { useWeather } from '../hooks/useWeather';
import { formatTime } from '../utils/formatDate';

const ICON_BASE = 'https://openweathermap.org/img/wn';

/**
 * Displays current weather details in a card
 */
export default function CurrentWeather() {
  const { currentWeather, tempSymbol, unit } = useWeather();

  if (!currentWeather) return null;

  const {
    name,
    sys: { sunrise, sunset },
    main: { temp, feels_like, humidity, pressure },
    wind: { speed },
    visibility,
    weather: [weather],
  } = currentWeather;

  const iconUrl = weather.iconUrl || `${ICON_BASE}/${weather.icon}@2x.png`;

  const windLabel = unit === 'imperial' ? `${Math.round(speed)} mph` : `${Math.round(speed)} m/s`;

  const sunriseVal = typeof sunrise === 'string' ? sunrise : formatTime(sunrise);
  const sunsetVal = typeof sunset === 'string' ? sunset : formatTime(sunset);
  const visibilityLabel = unit === 'imperial'
    ? `${(visibility / 1609.34).toFixed(1)} mi`
    : `${(visibility / 1000).toFixed(1)} km`;

  const stats = [
    { label: 'Feels Like', value: `${Math.round(feels_like)}${tempSymbol}` },
    { label: 'Humidity', value: `${humidity}%` },
    { label: 'Wind Speed', value: windLabel },
    { label: 'Pressure', value: `${pressure} hPa` },
    { label: 'Visibility', value: visibilityLabel },
    { label: 'Sunrise', value: sunriseVal },
    { label: 'Sunset', value: sunsetVal },
  ];

  return (
    <section
      className="rounded-2xl bg-white/80 dark:bg-slate-800/80 backdrop-blur border border-slate-200/50 dark:border-slate-700/50 shadow-lg overflow-hidden animate-fade-in"
      aria-labelledby="current-weather-heading"
    >
      <div className="p-6 sm:p-8">
        <h2 id="current-weather-heading" className="sr-only">
          Current weather
        </h2>

        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
          <div className="flex items-center gap-4">
            <img
              src={iconUrl}
              alt={weather.description}
              className="w-20 h-20"
            />
            <div>
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white">
                {name}
              </h3>
              <p className="text-slate-600 dark:text-slate-400 capitalize">
                {weather.description}
              </p>
            </div>
          </div>
          <div className="text-4xl sm:text-5xl font-bold text-slate-900 dark:text-white">
            {Math.round(temp)}
            <span className="text-2xl text-slate-500 dark:text-slate-400">
              {tempSymbol}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {stats.map(({ label, value }) => (
            <div
              key={label}
              className="p-3 rounded-xl bg-slate-50 dark:bg-slate-700/50"
            >
              <p className="text-xs text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                {label}
              </p>
              <p className="text-sm font-semibold text-slate-900 dark:text-white mt-1">
                {value}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
