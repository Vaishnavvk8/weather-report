import SearchBar from './components/SearchBar';
import CurrentWeather from './components/CurrentWeather';
import Forecast from './components/Forecast';
import WeatherHistory from './components/WeatherHistory';
import ThemeToggle from './components/ThemeToggle';
import UnitToggle from './components/UnitToggle';
import { useWeather } from './hooks/useWeather';

function App() {
  const { error, clearError } = useWeather();

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 via-amber-50/30 to-slate-200 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 text-slate-800 dark:text-slate-100 transition-colors">
      <div className="container mx-auto px-4 py-8 max-w-6xl">
        {/* Header with toggles */}
        <header className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-8">
          <h1 className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-amber-600 to-amber-500 bg-clip-text text-transparent">
            Weather App
          </h1>
          <div className="flex items-center gap-3">
            <UnitToggle />
            <ThemeToggle />
          </div>
        </header>

        {/* Search */}
        <div className="mb-8">
          <SearchBar />
        </div>

        {/* Error banner */}
        {error && (
          <div
            role="alert"
            className="mb-6 p-4 rounded-xl bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 flex items-center justify-between gap-4 animate-fade-in"
          >
            <p className="text-red-700 dark:text-red-300">{error}</p>
            <button
              onClick={clearError}
              className="shrink-0 px-3 py-1 rounded-lg bg-red-100 dark:bg-red-900/40 text-red-700 dark:text-red-300 hover:bg-red-200 dark:hover:bg-red-900/60 transition-colors"
              aria-label="Dismiss error"
            >
              Dismiss
            </button>
          </div>
        )}

        {/* Main content grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <CurrentWeather />
            <Forecast />
          </div>
          <div className="lg:col-span-1">
            <div className="lg:sticky lg:top-8">
              <WeatherHistory />
            </div>
          </div>
        </div>

        <footer className="mt-12 text-center text-sm text-slate-500 dark:text-slate-400">
          Powered by OpenWeatherMap • Search a city to get started
        </footer>
      </div>
    </div>
  );
}

export default App;
