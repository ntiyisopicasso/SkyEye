import { 
  Sun, 
  Moon, 
  Cloud, 
  CloudRain, 
  CloudSnow, 
  CloudLightning, 
  CloudDrizzle,
  Wind,
  CloudFog,
  Tornado
} from 'lucide-react';

interface WeatherIconProps {
  conditionId: number;
  icon?: string;
  size?: number;
  className?: string;
}

export const WeatherIcon = ({ conditionId, icon, size = 48, className = '' }: WeatherIconProps) => {
  const isNight = icon?.includes('n');
  
  const getIcon = () => {
    // Thunderstorm
    if (conditionId >= 200 && conditionId < 300) {
      return <CloudLightning size={size} className={`text-yellow-400 ${className}`} />;
    }
    // Drizzle
    if (conditionId >= 300 && conditionId < 400) {
      return <CloudDrizzle size={size} className={`text-blue-300 ${className}`} />;
    }
    // Rain
    if (conditionId >= 500 && conditionId < 600) {
      return <CloudRain size={size} className={`text-blue-400 ${className}`} />;
    }
    // Snow
    if (conditionId >= 600 && conditionId < 700) {
      return <CloudSnow size={size} className={`text-blue-100 ${className}`} />;
    }
    // Atmosphere (fog, mist, etc.)
    if (conditionId >= 700 && conditionId < 800) {
      if (conditionId === 781) {
        return <Tornado size={size} className={`text-gray-400 ${className}`} />;
      }
      return <CloudFog size={size} className={`text-gray-300 ${className}`} />;
    }
    // Clear
    if (conditionId === 800) {
      return isNight 
        ? <Moon size={size} className={`text-yellow-200 ${className}`} />
        : <Sun size={size} className={`text-yellow-400 ${className}`} />;
    }
    // Clouds
    if (conditionId > 800 && conditionId < 900) {
      if (conditionId === 801) {
        return (
          <div className="relative">
            {isNight 
              ? <Moon size={size * 0.7} className={`text-yellow-200 absolute -top-1 -left-1 ${className}`} />
              : <Sun size={size * 0.7} className={`text-yellow-400 absolute -top-1 -left-1 ${className}`} />
            }
            <Cloud size={size} className={`text-gray-300 relative z-10 ${className}`} />
          </div>
        );
      }
      return <Cloud size={size} className={`text-gray-300 ${className}`} />;
    }
    // Wind
    if (conditionId >= 900) {
      return <Wind size={size} className={`text-blue-200 ${className}`} />;
    }
    
    return <Cloud size={size} className={`text-gray-300 ${className}`} />;
  };

  return (
    <div className="flex items-center justify-center animate-float">
      {getIcon()}
    </div>
  );
};
