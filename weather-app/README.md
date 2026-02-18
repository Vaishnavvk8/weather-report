# Weather App

A production-ready weather application built with React (Vite), Tailwind CSS, and the OpenWeatherMap API.

## Features

- **Current Weather**: Search by city and view temperature, feels like, humidity, wind speed, pressure, visibility, sunrise/sunset, and weather description
- **5-Day Forecast**: Daily forecast cards with min/max temps, conditions, and icons
- **Weather History**: Recent searches stored in localStorage; click to reload
- **Unit Toggle**: Switch between °C and °F
- **Theme Toggle**: Dark and light mode
- **Error Handling**: Invalid city and API error messages
- **Loading States**: Spinner during API calls
- **Responsive Design**: Works on mobile, tablet, and desktop

## Tech Stack

- React 18 (Vite)
- Axios
- Context API
- Tailwind CSS

## Prerequisites

- Node.js 18+
- npm or yarn

## Setup

1. **Clone and install dependencies**

   ```bash
   cd weather-app
   npm install
   ```

2. **Configure API key**

   Create a `.env` file in the project root (copy from `.env.example`):

   ```bash
   cp .env.example .env
   ```

   Edit `.env` and add your OpenWeatherMap API key:

   ```
   VITE_WEATHER_API_KEY=your_api_key_here
   ```

   Get a free API key at [OpenWeatherMap](https://openweathermap.org/api).

3. **Run the development server**

   ```bash
   npm run dev
   ```

   Open [http://localhost:5173](http://localhost:5173) in your browser.

## Build

```bash
npm run build
```

Output is in the `dist` folder.

## Preview Production Build

```bash
npm run preview
```

## Deployment (Vercel)

### Option 1: Deploy via Vercel CLI

1. Install Vercel CLI:

   ```bash
   npm i -g vercel
   ```

2. Deploy from the project root:

   ```bash
   cd weather-app
   vercel
   ```

3. Add environment variable in Vercel dashboard:
   - Project → Settings → Environment Variables
   - Add `VITE_WEATHER_API_KEY` with your API key
   - Redeploy after adding

### Option 2: Deploy via GitHub

1. Push the project to a GitHub repository.

2. Go to [vercel.com](https://vercel.com) and sign in.

3. **Import Project** → select your repository.

4. Configure:
   - **Framework Preset**: Vite
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
   - **Root Directory**: `weather-app` (if app is in a subfolder)

5. Add **Environment Variable**:
   - Name: `VITE_WEATHER_API_KEY`
   - Value: your OpenWeatherMap API key

6. Click **Deploy**.

### Important: Environment Variables

Vercel must have `VITE_WEATHER_API_KEY` set in the project environment variables. Without it, API calls will fail. Redeploy after adding or changing environment variables.

## Project Structure

```
src/
  components/
    SearchBar.jsx
    CurrentWeather.jsx
    Forecast.jsx
    WeatherHistory.jsx
    ThemeToggle.jsx
    UnitToggle.jsx
  context/
    WeatherContext.jsx
  hooks/
    useWeather.js
  services/
    weatherService.js
  utils/
    formatDate.js
  App.jsx
  main.jsx
  index.css
```

## License

MIT
