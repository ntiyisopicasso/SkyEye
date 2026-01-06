import { DailyForecast } from '@/types/weather';
import { WeatherIcon } from './WeatherIcon';

interface WeeklyForecastProps {
  forecast: DailyForecast[];
}

export const WeeklyForecast = ({ forecast }: WeeklyForecastProps) => {
  const formatDay = (timestamp: number, index: number) => {
    if (index === 0) return 'Today';
    const date = new Date(timestamp * 1000);
    return date.toLocaleDateString('en-US', { weekday: 'short' });
  };

  return (
    <div className="glass-card p-4 md:p-6 animate-slide-up" style={{ animationDelay: '0.2s' }}>
      <h3 className="text-sm font-medium text-muted-foreground mb-4">7-Day Forecast</h3>
      
      <div className="space-y-3">
        {forecast.map((day, index) => (
          <div 
            key={day.dt}
            className="flex items-center justify-between p-2 rounded-xl hover:bg-muted/20 transition-colors"
          >
            <span className="text-sm text-foreground w-16">
              {formatDay(day.dt, index)}
            </span>
            
            <div className="flex items-center gap-2">
              <WeatherIcon 
                conditionId={day.condition.id}
                icon={day.condition.icon}
                size={24}
              />
              {day.pop > 0 && (
                <span className="text-xs text-blue-400 w-8">
                  {Math.round(day.pop * 100)}%
                </span>
              )}
            </div>
            
            <div className="flex items-center gap-3 text-sm">
              <span className="text-foreground font-medium">{Math.round(day.tempMax)}°</span>
              <div className="w-20 h-1 rounded-full bg-muted overflow-hidden">
                <div 
                  className="h-full rounded-full bg-gradient-to-r from-blue-400 to-orange-400"
                  style={{ 
                    width: `${((day.tempMax - day.tempMin) / 20) * 100}%`,
                    marginLeft: `${((day.tempMin - 5) / 30) * 100}%`
                  }}
                />
              </div>
              <span className="text-muted-foreground">{Math.round(day.tempMin)}°</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
