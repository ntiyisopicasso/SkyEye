import { WeatherDashboard } from '@/components/weather/WeatherDashboard';
import { Helmet } from 'react-helmet-async';

const Index = () => {
  return (
    <>
      <Helmet>
        <title>Weather Dashboard - Real-time Weather Forecasts</title>
        <meta name="description" content="Beautiful weather dashboard with real-time forecasts, hourly and weekly predictions, air quality, UV index, and more. Search any city worldwide." />
        <meta name="keywords" content="weather, forecast, temperature, humidity, wind, air quality, UV index" />
      </Helmet>
      <WeatherDashboard />
    </>
  );
};

export default Index;
