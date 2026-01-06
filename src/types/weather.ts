export interface WeatherCondition {
  id: number;
  main: string;
  description: string;
  icon: string;
}

export interface CurrentWeather {
  city: string;
  country: string;
  temp: number;
  feelsLike: number;
  tempMin: number;
  tempMax: number;
  humidity: number;
  pressure: number;
  windSpeed: number;
  windDeg: number;
  visibility: number;
  condition: WeatherCondition;
  sunrise: number;
  sunset: number;
  dt: number;
}

export interface HourlyForecast {
  dt: number;
  temp: number;
  condition: WeatherCondition;
  pop: number; // probability of precipitation
}

export interface DailyForecast {
  dt: number;
  tempMin: number;
  tempMax: number;
  condition: WeatherCondition;
  pop: number;
  humidity: number;
  windSpeed: number;
}

export interface AirQuality {
  aqi: number;
  level: string;
  color: string;
}

export interface WeatherData {
  current: CurrentWeather;
  hourly: HourlyForecast[];
  daily: DailyForecast[];
  airQuality: AirQuality;
  uvIndex: number;
  rainfall: number;
}

export interface FavoriteLocation {
  id: string;
  city: string;
  country: string;
  temp: number;
  tempMin: number;
  tempMax: number;
  condition: WeatherCondition;
}
