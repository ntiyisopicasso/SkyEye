import { WeatherData, FavoriteLocation } from '@/types/weather';

export const mockWeatherData: WeatherData = {
  current: {
    city: 'Montreal',
    country: 'Canada',
    temp: 19,
    feelsLike: 18,
    tempMin: 18,
    tempMax: 24,
    humidity: 65,
    pressure: 1015,
    windSpeed: 9.7,
    windDeg: 350,
    visibility: 10000,
    condition: {
      id: 801,
      main: 'Clear',
      description: 'Mostly Clear',
      icon: '02n',
    },
    sunrise: Date.now() / 1000 + 3600 * 6, // 6 hours from now
    sunset: Date.now() / 1000 + 3600 * 12, // 12 hours from now
    dt: Date.now() / 1000,
  },
  hourly: [
    { dt: Date.now() / 1000, temp: 19, condition: { id: 801, main: 'Clear', description: 'clear sky', icon: '02n' }, pop: 0.3 },
    { dt: Date.now() / 1000 + 3600, temp: 19, condition: { id: 801, main: 'Clear', description: 'clear sky', icon: '02n' }, pop: 0.1 },
    { dt: Date.now() / 1000 + 7200, temp: 18, condition: { id: 801, main: 'Clear', description: 'clear sky', icon: '02n' }, pop: 0 },
    { dt: Date.now() / 1000 + 10800, temp: 18, condition: { id: 800, main: 'Clear', description: 'clear sky', icon: '01n' }, pop: 0 },
    { dt: Date.now() / 1000 + 14400, temp: 19, condition: { id: 800, main: 'Clear', description: 'clear sky', icon: '01n' }, pop: 0 },
    { dt: Date.now() / 1000 + 18000, temp: 19, condition: { id: 800, main: 'Clear', description: 'clear sky', icon: '01d' }, pop: 0 },
  ],
  daily: [
    { dt: Date.now() / 1000, tempMin: 15, tempMax: 22, condition: { id: 800, main: 'Clear', description: 'clear sky', icon: '01d' }, pop: 0, humidity: 60, windSpeed: 8 },
    { dt: Date.now() / 1000 + 86400, tempMin: 14, tempMax: 21, condition: { id: 801, main: 'Clouds', description: 'few clouds', icon: '02d' }, pop: 0.1, humidity: 65, windSpeed: 10 },
    { dt: Date.now() / 1000 + 172800, tempMin: 16, tempMax: 24, condition: { id: 800, main: 'Clear', description: 'clear sky', icon: '01d' }, pop: 0, humidity: 55, windSpeed: 6 },
    { dt: Date.now() / 1000 + 259200, tempMin: 13, tempMax: 20, condition: { id: 500, main: 'Rain', description: 'light rain', icon: '10d' }, pop: 0.6, humidity: 75, windSpeed: 12 },
    { dt: Date.now() / 1000 + 345600, tempMin: 12, tempMax: 18, condition: { id: 501, main: 'Rain', description: 'moderate rain', icon: '10d' }, pop: 0.8, humidity: 80, windSpeed: 15 },
    { dt: Date.now() / 1000 + 432000, tempMin: 14, tempMax: 22, condition: { id: 802, main: 'Clouds', description: 'scattered clouds', icon: '03d' }, pop: 0.2, humidity: 60, windSpeed: 8 },
    { dt: Date.now() / 1000 + 518400, tempMin: 15, tempMax: 23, condition: { id: 800, main: 'Clear', description: 'clear sky', icon: '01d' }, pop: 0, humidity: 50, windSpeed: 5 },
  ],
  airQuality: {
    aqi: 3,
    level: 'Low Health Risk',
    color: '#7DD87D',
  },
  uvIndex: 4,
  rainfall: 1.8,
};

export const mockFavoriteLocations: FavoriteLocation[] = [
  {
    id: '1',
    city: 'Montreal',
    country: 'Canada',
    temp: 19,
    tempMin: 18,
    tempMax: 24,
    condition: { id: 500, main: 'Rain', description: 'Mid Rain', icon: '10n' },
  },
  {
    id: '2',
    city: 'Toronto',
    country: 'Canada',
    temp: 20,
    tempMin: 19,
    tempMax: 21,
    condition: { id: 802, main: 'Clouds', description: 'Fast Wind', icon: '03d' },
  },
  {
    id: '3',
    city: 'Tokyo',
    country: 'Japan',
    temp: 13,
    tempMin: 8,
    tempMax: 16,
    condition: { id: 501, main: 'Rain', description: 'Showers', icon: '09d' },
  },
  {
    id: '4',
    city: 'Tennessee',
    country: 'United States',
    temp: 23,
    tempMin: 16,
    tempMax: 26,
    condition: { id: 781, main: 'Tornado', description: 'Tornado', icon: '50d' },
  },
];
