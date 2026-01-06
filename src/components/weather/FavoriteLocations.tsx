import { FavoriteLocation } from '@/types/weather';
import { WeatherIcon } from './WeatherIcon';
import { Plus } from 'lucide-react';

interface FavoriteLocationsProps {
  locations: FavoriteLocation[];
  onSelectLocation: (location: FavoriteLocation) => void;
  onAddLocation: () => void;
}

export const FavoriteLocations = ({ 
  locations, 
  onSelectLocation, 
  onAddLocation 
}: FavoriteLocationsProps) => {
  return (
    <div className="space-y-3 animate-slide-up" style={{ animationDelay: '0.4s' }}>
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-medium text-muted-foreground">Favorite Locations</h3>
        <button 
          onClick={onAddLocation}
          className="p-1.5 rounded-lg hover:bg-muted/30 text-muted-foreground hover:text-foreground transition-colors"
        >
          <Plus size={18} />
        </button>
      </div>
      
      {locations.map((location, index) => (
        <button
          key={location.id}
          onClick={() => onSelectLocation(location)}
          className="w-full glass-card-hover p-4 flex items-center justify-between text-left group"
          style={{ animationDelay: `${0.4 + index * 0.1}s` }}
        >
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-1">
              <span className="text-xs text-muted-foreground">
                H:{location.tempMax}° L:{location.tempMin}°
              </span>
            </div>
            <h4 className="text-sm font-medium text-foreground">
              {location.city}, {location.country}
            </h4>
            <p className="text-xs text-muted-foreground capitalize">
              {location.condition.description}
            </p>
          </div>
          
          <div className="flex items-center gap-3">
            <span className="text-3xl font-light text-foreground">
              {location.temp}°
            </span>
            <WeatherIcon 
              conditionId={location.condition.id}
              icon={location.condition.icon}
              size={36}
            />
          </div>
        </button>
      ))}
    </div>
  );
};
