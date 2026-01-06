import { useState, useEffect } from 'react';
import { SearchBar } from './SearchBar';
import { CurrentWeatherCard } from './CurrentWeatherCard';
import { HourlyForecast } from './HourlyForecast';
import { WeeklyForecast } from './WeeklyForecast';
import { WeatherDetails } from './WeatherDetails';
import { FavoriteLocations } from './FavoriteLocations';
import { StarField } from './StarField';
import { TemperatureChart } from './TemperatureChart';
import { useWeather } from '@/hooks/useWeather';
import { WeatherData, FavoriteLocation } from '@/types/weather';
import { toast } from 'sonner';
import { Star, Loader2 } from 'lucide-react';
import weatherLogo from '@/assets/weather-logo.svg';

export const WeatherDashboard = () => {
  const { weatherData, isLoading, fetchByCity, fetchCurrentLocation, fetchDefaultLocation } = useWeather();
  const [favorites, setFavorites] = useState<FavoriteLocation[]>([]);
  const [hasInitialized, setHasInitialized] = useState(false);

  useEffect(() => {
    // Load favorites from localStorage on mount
    const savedFavorites = localStorage.getItem('weatherFavorites');
    if (savedFavorites) {
      try {
        setFavorites(JSON.parse(savedFavorites));
      } catch (e) {
        console.error('Failed to parse favorites from localStorage');
      }
    }

    // Fetch weather on mount - try geolocation first, fallback to Johannesburg
    const initWeather = async () => {
      await fetchCurrentLocation();
      setHasInitialized(true);
    };
    initWeather();
  }, [fetchCurrentLocation]);

  const handleSearch = async (city: string) => {
    const result = await fetchByCity(city);
    if (result) {
      toast.success(`Weather updated for ${city}`);
    }
  };

  const handleGetLocation = async () => {
    const result = await fetchCurrentLocation();
    if (result) {
      toast.success(`Showing weather for ${result.current.city}`);
    }
  };

  const handleSelectLocation = async (location: FavoriteLocation) => {
    const result = await fetchByCity(location.city);
    if (result) {
      toast.success(`Showing weather for ${location.city}`);
    }
  };

  const handleAddLocation = () => {
    toast.info('Search for a city and click the star to add it to favorites');
  };

  const handleAddToFavorites = () => {
    if (!weatherData) return;

    const newFavorite: FavoriteLocation = {
      id: Date.now().toString(),
      city: weatherData.current.city,
      country: weatherData.current.country,
      temp: weatherData.current.temp,
      tempMin: weatherData.current.tempMin,
      tempMax: weatherData.current.tempMax,
      condition: weatherData.current.condition,
    };

    const exists = favorites.some(f => f.city.toLowerCase() === newFavorite.city.toLowerCase());
    if (exists) {
      toast.info(`${newFavorite.city} is already in your favorites`);
      return;
    }

    const updatedFavorites = [...favorites, newFavorite];
    setFavorites(updatedFavorites);
    localStorage.setItem('weatherFavorites', JSON.stringify(updatedFavorites));
    toast.success(`Added ${newFavorite.city} to favorites`);
  };

  // Show loading state during initial load
  if (!hasInitialized || (!weatherData && isLoading)) {
    return (
      <div className="min-h-screen weather-gradient-bg flex items-center justify-center">
        <StarField />
        <div className="relative z-10 flex flex-col items-center gap-4">
          <Loader2 className="w-12 h-12 text-primary animate-spin" />
          <p className="text-foreground/70">Loading weather data...</p>
        </div>
      </div>
    );
  }

  if (!weatherData) {
    return (
      <div className="min-h-screen weather-gradient-bg flex items-center justify-center">
        <StarField />
        <div className="relative z-10 text-center">
          <p className="text-foreground/70 mb-4">Failed to load weather data</p>
          <button 
            onClick={() => fetchDefaultLocation()}
            className="px-4 py-2 bg-primary text-primary-foreground rounded-lg"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen weather-gradient-bg">
      {/* Star field background */}
      <StarField />
      
      {/* Decorative background elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-1/4 w-96 h-96 bg-weather-purple-light/10 rounded-full blur-3xl animate-pulse-soft" />
        <div className="absolute bottom-20 right-1/4 w-80 h-80 bg-weather-indigo/10 rounded-full blur-3xl animate-pulse-soft" style={{ animationDelay: '1s' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-3xl" />
      </div>
      
      <div className="relative z-10 container mx-auto px-4 py-6 md:py-10">
        {/* Header */}
        <header className="flex flex-col md:flex-row items-center justify-between gap-4 mb-8">
          <div className="flex items-center gap-3">
            <img src={weatherLogo} alt="Weather Dashboard" className="w-10 h-10" />
            <h1 className="text-xl font-semibold text-foreground">Weather</h1>
          </div>
          
          <SearchBar 
            onSearch={handleSearch}
            onGetLocation={handleGetLocation}
            isLoading={isLoading}
          />
          
          <button 
            onClick={handleAddToFavorites}
            className="p-2.5 rounded-xl glass-card-hover text-muted-foreground hover:text-yellow-400 transition-colors"
            title="Add to favorites"
          >
            <Star size={20} />
          </button>
        </header>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left Column - Current Weather */}
          <div className="lg:col-span-4 space-y-6">
            <CurrentWeatherCard weather={weatherData.current} />
            <HourlyForecast forecast={weatherData.hourly} />
          </div>

          {/* Middle Column - Details & Chart */}
          <div className="lg:col-span-5 space-y-6">
            <WeatherDetails weather={weatherData} />
            <TemperatureChart 
              hourlyData={weatherData.hourly} 
              dailyData={weatherData.daily} 
            />
            <WeeklyForecast forecast={weatherData.daily} />
          </div>

          {/* Right Column - Favorites */}
          <div className="lg:col-span-3">
            <FavoriteLocations 
              locations={favorites}
              onSelectLocation={handleSelectLocation}
              onAddLocation={handleAddLocation}
            />
          </div>
        </div>

        {/* Footer */}
        <footer className="mt-12 text-center text-xs text-muted-foreground">
          <p>Powered by Open-Meteo free weather API</p>
        </footer>
      </div>
    </div>
  );
};
