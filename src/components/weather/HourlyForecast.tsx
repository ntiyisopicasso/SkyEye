import { HourlyForecast as HourlyForecastType } from '@/types/weather';
import { WeatherIcon } from './WeatherIcon';

interface HourlyForecastProps {
  forecast: HourlyForecastType[];
}

export const HourlyForecast = ({ forecast }: HourlyForecastProps) => {
  const formatTime = (timestamp: number) => {
    const date = new Date(timestamp * 1000);
    const now = new Date();
    const hours = date.getHours();
    
    if (Math.abs(date.getTime() - now.getTime()) < 3600000) {
      return 'Now';
    }
    
    return `${hours}:00`;
  };

  return (
    <div className="glass-card p-4 md:p-6 animate-slide-up" style={{ animationDelay: '0.1s' }}>
      <div className="flex gap-2 mb-4">
        <button className="px-4 py-1.5 text-sm rounded-full bg-primary/20 text-primary font-medium">
          Hourly Forecast
        </button>
        <button className="px-4 py-1.5 text-sm rounded-full text-muted-foreground hover:text-foreground transition-colors">
          Weekly Forecast
        </button>
      </div>
      
      <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-thin">
        {forecast.map((hour, index) => (
          <div 
            key={hour.dt}
            className={`flex flex-col items-center min-w-[60px] p-3 rounded-2xl transition-all ${
              index === 0 ? 'bg-primary/20 border border-primary/30' : 'hover:bg-muted/30'
            }`}
          >
            <span className="text-xs text-muted-foreground mb-2">
              {formatTime(hour.dt)}
            </span>
            <WeatherIcon 
              conditionId={hour.condition.id}
              icon={hour.condition.icon}
              size={28}
            />
            {hour.pop > 0 && (
              <span className="text-xs text-blue-400 mt-1">
                {Math.round(hour.pop * 100)}%
              </span>
            )}
            <span className="text-sm font-medium text-foreground mt-2">
              {Math.round(hour.temp)}°
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};
