import { CurrentWeather } from '@/types/weather';
import { WeatherIcon } from './WeatherIcon';

interface CurrentWeatherCardProps {
  weather: CurrentWeather;
}

export const CurrentWeatherCard = ({ weather }: CurrentWeatherCardProps) => {
  return (
    <div className="glass-card p-6 md:p-8 text-center animate-fade-in">
      <h1 className="text-2xl md:text-3xl font-semibold text-foreground mb-1">
        {weather.city}
      </h1>
      <p className="text-sm text-muted-foreground mb-6">
        {weather.temp}° | {weather.condition.description}
      </p>
      
      <div className="flex justify-center mb-6">
        <WeatherIcon 
          conditionId={weather.condition.id} 
          icon={weather.condition.icon}
          size={100}
        />
      </div>
      
      <div className="text-7xl md:text-8xl font-light text-foreground mb-2">
        {weather.temp}°
      </div>
      
      <p className="text-lg text-muted-foreground capitalize mb-4">
        {weather.condition.description}
      </p>
      
      <div className="flex justify-center gap-6 text-sm text-muted-foreground">
        <span>H:{weather.tempMax}°</span>
        <span>L:{weather.tempMin}°</span>
      </div>
    </div>
  );
};
