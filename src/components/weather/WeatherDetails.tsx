import { WeatherData } from '@/types/weather';
import { Wind, Droplets, Sun, Sunrise, Sunset, Eye, Gauge, ThermometerSun } from 'lucide-react';

interface WeatherDetailsProps {
  weather: WeatherData;
}

export const WeatherDetails = ({ weather }: WeatherDetailsProps) => {
  const formatTime = (timestamp: number) => {
    const date = new Date(timestamp * 1000);
    return date.toLocaleTimeString('en-US', { 
      hour: 'numeric', 
      minute: '2-digit',
      hour12: true 
    });
  };

  const getWindDirection = (deg: number) => {
    const directions = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];
    const index = Math.round(deg / 45) % 8;
    return directions[index];
  };

  const getUVLevel = (uv: number) => {
    if (uv <= 2) return { level: 'Low', color: 'text-green-400' };
    if (uv <= 5) return { level: 'Moderate', color: 'text-yellow-400' };
    if (uv <= 7) return { level: 'High', color: 'text-orange-400' };
    if (uv <= 10) return { level: 'Very High', color: 'text-red-400' };
    return { level: 'Extreme', color: 'text-purple-400' };
  };

  const uvInfo = getUVLevel(weather.uvIndex);

  const detailCards = [
    {
      icon: <div className="w-4 h-4 rounded-full bg-gradient-to-r from-green-400 to-yellow-400" />,
      title: 'AIR QUALITY',
      value: `${weather.airQuality.aqi}`,
      subtitle: weather.airQuality.level,
      extra: <span className="text-xs text-primary mt-1">See more →</span>,
    },
    {
      icon: <Sun size={18} className="text-yellow-400" />,
      title: 'UV INDEX',
      value: weather.uvIndex.toString(),
      subtitle: uvInfo.level,
      extra: <span className={`text-xs ${uvInfo.color}`}>{uvInfo.level}</span>,
    },
    {
      icon: <Sunrise size={18} className="text-orange-300" />,
      title: 'SUNRISE',
      value: formatTime(weather.current.sunrise),
      subtitle: `Sunset: ${formatTime(weather.current.sunset)}`,
    },
    {
      icon: <Wind size={18} className="text-blue-300" />,
      title: 'WIND',
      value: `${weather.current.windSpeed}`,
      subtitle: 'km/h',
      extra: (
        <div className="flex items-center gap-1 text-xs text-muted-foreground mt-1">
          <div 
            className="w-0 h-0 border-l-4 border-r-4 border-b-8 border-l-transparent border-r-transparent border-b-blue-400"
            style={{ transform: `rotate(${weather.current.windDeg}deg)` }}
          />
          {getWindDirection(weather.current.windDeg)}
        </div>
      ),
    },
    {
      icon: <Droplets size={18} className="text-blue-400" />,
      title: 'RAINFALL',
      value: `${weather.rainfall}`,
      subtitle: 'mm in last hour',
    },
    {
      icon: <ThermometerSun size={18} className="text-orange-400" />,
      title: 'FEELS LIKE',
      value: `${weather.current.feelsLike}°`,
      subtitle: 'Actual temperature',
    },
    {
      icon: <Droplets size={18} className="text-cyan-400" />,
      title: 'HUMIDITY',
      value: `${weather.current.humidity}%`,
      subtitle: 'Dew point: 16°',
    },
    {
      icon: <Eye size={18} className="text-gray-300" />,
      title: 'VISIBILITY',
      value: `${(weather.current.visibility / 1000).toFixed(1)}`,
      subtitle: 'km',
    },
    {
      icon: <Gauge size={18} className="text-purple-400" />,
      title: 'PRESSURE',
      value: `${weather.current.pressure}`,
      subtitle: 'hPa',
    },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 gap-3 animate-slide-up" style={{ animationDelay: '0.3s' }}>
      {detailCards.map((card, index) => (
        <div 
          key={card.title}
          className="glass-card-hover p-4 flex flex-col"
          style={{ animationDelay: `${0.3 + index * 0.05}s` }}
        >
          <div className="flex items-center gap-2 mb-3">
            {card.icon}
            <span className="text-[10px] tracking-wider text-muted-foreground font-medium">
              {card.title}
            </span>
          </div>
          
          <div className="flex items-baseline gap-1">
            <span className="text-2xl font-semibold text-foreground">
              {card.value}
            </span>
            {card.subtitle && !card.extra && (
              <span className="text-xs text-muted-foreground">
                {card.subtitle}
              </span>
            )}
          </div>
          
          {card.subtitle && card.extra && (
            <span className="text-xs text-muted-foreground mt-1">
              {card.subtitle}
            </span>
          )}
          
          {card.extra && card.extra}
        </div>
      ))}
    </div>
  );
};
