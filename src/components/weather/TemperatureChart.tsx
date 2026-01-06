import { useState } from 'react';
import { HourlyForecast, DailyForecast } from '@/types/weather';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';

interface TemperatureChartProps {
  hourlyData: HourlyForecast[];
  dailyData: DailyForecast[];
}

type ChartMode = 'hourly' | 'weekly';

export const TemperatureChart = ({ hourlyData, dailyData }: TemperatureChartProps) => {
  const [mode, setMode] = useState<ChartMode>('hourly');

  const formatHourlyData = () => {
    return hourlyData.slice(0, 12).map((hour) => {
      const date = new Date(hour.dt * 1000);
      const now = new Date();
      const isNow = Math.abs(date.getTime() - now.getTime()) < 3600000;
      
      return {
        time: isNow ? 'Now' : `${date.getHours()}:00`,
        temp: Math.round(hour.temp),
        condition: hour.condition.main,
      };
    });
  };

  const formatDailyData = () => {
    return dailyData.map((day, index) => {
      const date = new Date(day.dt * 1000);
      const dayName = index === 0 
        ? 'Today' 
        : date.toLocaleDateString('en-US', { weekday: 'short' });
      
      return {
        time: dayName,
        temp: Math.round((day.tempMax + day.tempMin) / 2),
        tempMax: Math.round(day.tempMax),
        tempMin: Math.round(day.tempMin),
        condition: day.condition.main,
      };
    });
  };

  const chartData = mode === 'hourly' ? formatHourlyData() : formatDailyData();

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="glass-card p-3 rounded-xl border border-border/50">
          <p className="text-sm font-medium text-foreground">{label}</p>
          {mode === 'weekly' ? (
            <>
              <p className="text-xs text-muted-foreground">
                High: <span className="text-primary font-medium">{data.tempMax}°</span>
              </p>
              <p className="text-xs text-muted-foreground">
                Low: <span className="text-weather-blue font-medium">{data.tempMin}°</span>
              </p>
            </>
          ) : (
            <p className="text-xs text-muted-foreground">
              Temperature: <span className="text-primary font-medium">{data.temp}°</span>
            </p>
          )}
          <p className="text-xs text-muted-foreground mt-1">{data.condition}</p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="glass-card p-4 md:p-6 animate-slide-up" style={{ animationDelay: '0.2s' }}>
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-foreground">Temperature Trend</h3>
        <div className="flex gap-2">
          <button
            onClick={() => setMode('hourly')}
            className={`px-4 py-1.5 text-sm rounded-full transition-colors ${
              mode === 'hourly'
                ? 'bg-primary/20 text-primary font-medium'
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            Hourly
          </button>
          <button
            onClick={() => setMode('weekly')}
            className={`px-4 py-1.5 text-sm rounded-full transition-colors ${
              mode === 'weekly'
                ? 'bg-primary/20 text-primary font-medium'
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            Weekly
          </button>
        </div>
      </div>
      
      <div className="h-[200px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart
            data={chartData}
            margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
          >
            <defs>
              <linearGradient id="tempGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="hsl(250, 80%, 60%)" stopOpacity={0.4} />
                <stop offset="100%" stopColor="hsl(250, 80%, 60%)" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid 
              strokeDasharray="3 3" 
              stroke="hsla(250, 20%, 40%, 0.3)" 
              vertical={false}
            />
            <XAxis 
              dataKey="time" 
              axisLine={false}
              tickLine={false}
              tick={{ fill: 'hsl(250, 10%, 70%)', fontSize: 12 }}
              dy={10}
            />
            <YAxis 
              axisLine={false}
              tickLine={false}
              tick={{ fill: 'hsl(250, 10%, 70%)', fontSize: 12 }}
              tickFormatter={(value) => `${value}°`}
              domain={['dataMin - 2', 'dataMax + 2']}
            />
            <Tooltip content={<CustomTooltip />} />
            <Area
              type="monotone"
              dataKey="temp"
              stroke="hsl(250, 80%, 60%)"
              strokeWidth={2}
              fill="url(#tempGradient)"
              dot={{
                fill: 'hsl(250, 80%, 60%)',
                strokeWidth: 0,
                r: 4,
              }}
              activeDot={{
                fill: 'hsl(250, 80%, 70%)',
                strokeWidth: 2,
                stroke: 'hsl(250, 80%, 60%)',
                r: 6,
              }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
      
      <div className="flex items-center justify-center gap-4 mt-4 text-xs text-muted-foreground">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-primary" />
          <span>Temperature (°C)</span>
        </div>
      </div>
    </div>
  );
};
