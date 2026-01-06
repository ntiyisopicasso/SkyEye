import { useState, useCallback } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { WeatherData } from '@/types/weather';
import { toast } from 'sonner';

// Default to Johannesburg, South Africa
const DEFAULT_LOCATION = {
  lat: -26.2041,
  lon: 28.0473,
  city: 'Johannesburg',
};

export const useWeather = () => {
  const [weatherData, setWeatherData] = useState<WeatherData | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchWeather = useCallback(async (params: { lat?: number; lon?: number; city?: string }) => {
    setIsLoading(true);
    setError(null);

    try {
      const { data, error: fnError } = await supabase.functions.invoke('get-weather', {
        body: params,
      });

      if (fnError) {
        throw new Error(fnError.message);
      }

      if (data.error) {
        throw new Error(data.error);
      }

      setWeatherData(data);
      return data;
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to fetch weather';
      setError(message);
      toast.error(message);
      return null;
    } finally {
      setIsLoading(false);
    }
  }, []);

  const fetchByCity = useCallback(async (city: string) => {
    return fetchWeather({ city });
  }, [fetchWeather]);

  const fetchByCoords = useCallback(async (lat: number, lon: number) => {
    return fetchWeather({ lat, lon });
  }, [fetchWeather]);

  const fetchCurrentLocation = useCallback(async () => {
    if (!('geolocation' in navigator)) {
      toast.error('Geolocation is not supported');
      // Fallback to default location
      return fetchWeather(DEFAULT_LOCATION);
    }

    return new Promise<WeatherData | null>((resolve) => {
      navigator.geolocation.getCurrentPosition(
        async (position) => {
          const result = await fetchByCoords(position.coords.latitude, position.coords.longitude);
          resolve(result);
        },
        async () => {
          toast.info('Location access denied. Showing Johannesburg weather.');
          const result = await fetchWeather(DEFAULT_LOCATION);
          resolve(result);
        },
        { timeout: 10000 }
      );
    });
  }, [fetchByCoords, fetchWeather]);

  const fetchDefaultLocation = useCallback(async () => {
    return fetchWeather(DEFAULT_LOCATION);
  }, [fetchWeather]);

  return {
    weatherData,
    isLoading,
    error,
    fetchByCity,
    fetchByCoords,
    fetchCurrentLocation,
    fetchDefaultLocation,
  };
};
