import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

// Weather code mapping to conditions
const weatherCodeMap: Record<number, { main: string; description: string; icon: string }> = {
  0: { main: 'Clear', description: 'Clear sky', icon: '01d' },
  1: { main: 'Clear', description: 'Mainly clear', icon: '01d' },
  2: { main: 'Clouds', description: 'Partly cloudy', icon: '02d' },
  3: { main: 'Clouds', description: 'Overcast', icon: '04d' },
  45: { main: 'Fog', description: 'Fog', icon: '50d' },
  48: { main: 'Fog', description: 'Depositing rime fog', icon: '50d' },
  51: { main: 'Drizzle', description: 'Light drizzle', icon: '09d' },
  53: { main: 'Drizzle', description: 'Moderate drizzle', icon: '09d' },
  55: { main: 'Drizzle', description: 'Dense drizzle', icon: '09d' },
  61: { main: 'Rain', description: 'Slight rain', icon: '10d' },
  63: { main: 'Rain', description: 'Moderate rain', icon: '10d' },
  65: { main: 'Rain', description: 'Heavy rain', icon: '10d' },
  71: { main: 'Snow', description: 'Slight snow', icon: '13d' },
  73: { main: 'Snow', description: 'Moderate snow', icon: '13d' },
  75: { main: 'Snow', description: 'Heavy snow', icon: '13d' },
  77: { main: 'Snow', description: 'Snow grains', icon: '13d' },
  80: { main: 'Rain', description: 'Slight showers', icon: '09d' },
  81: { main: 'Rain', description: 'Moderate showers', icon: '09d' },
  82: { main: 'Rain', description: 'Violent showers', icon: '09d' },
  85: { main: 'Snow', description: 'Slight snow showers', icon: '13d' },
  86: { main: 'Snow', description: 'Heavy snow showers', icon: '13d' },
  95: { main: 'Thunderstorm', description: 'Thunderstorm', icon: '11d' },
  96: { main: 'Thunderstorm', description: 'Thunderstorm with hail', icon: '11d' },
  99: { main: 'Thunderstorm', description: 'Thunderstorm with heavy hail', icon: '11d' },
};

function getWeatherCondition(code: number, isDay: boolean) {
  const condition = weatherCodeMap[code] || { main: 'Unknown', description: 'Unknown', icon: '01d' };
  const icon = isDay ? condition.icon : condition.icon.replace('d', 'n');
  return { ...condition, icon, id: code };
}

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const body = await req.json();
    const { lat, lon, city, action } = body;
    
    // Handle city search suggestions
    if (action === 'search') {
      const query = body.query;
      if (!query || query.length < 2) {
        return new Response(JSON.stringify({ results: [] }), {
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        });
      }
      
      const geocodeUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(query)}&count=5&language=en`;
      console.log(`Searching cities: ${geocodeUrl}`);
      
      const geocodeRes = await fetch(geocodeUrl);
      const geocodeData = await geocodeRes.json();
      
      const results = (geocodeData.results || []).map((r: any) => ({
        name: r.name,
        country: r.country || '',
        admin1: r.admin1 || '',
        latitude: r.latitude,
        longitude: r.longitude,
      }));
      
      return new Response(JSON.stringify({ results }), {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    console.log(`Weather request for: lat=${lat}, lon=${lon}, city=${city}`);

    let latitude = lat;
    let longitude = lon;
    let cityName = city || 'Unknown';
    let countryName = '';

    // If city name provided, geocode it first
    if (city && !lat && !lon) {
      const geocodeUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=en`;
      console.log(`Geocoding: ${geocodeUrl}`);
      
      const geocodeRes = await fetch(geocodeUrl);
      const geocodeData = await geocodeRes.json();
      
      if (geocodeData.results && geocodeData.results.length > 0) {
        latitude = geocodeData.results[0].latitude;
        longitude = geocodeData.results[0].longitude;
        cityName = geocodeData.results[0].name;
        countryName = geocodeData.results[0].country || '';
        console.log(`Geocoded to: ${cityName}, ${countryName} (${latitude}, ${longitude})`);
      } else {
        throw new Error(`City not found: ${city}`);
      }
    }

    // Reverse geocode if we have coordinates but no city - use Nominatim
    if (latitude && longitude && !city) {
      const reverseUrl = `https://nominatim.openstreetmap.org/reverse?lat=${latitude}&lon=${longitude}&format=json&zoom=10`;
      console.log(`Reverse geocoding: ${reverseUrl}`);
      
      try {
        const reverseRes = await fetch(reverseUrl, {
          headers: {
            'User-Agent': 'WeatherDashboard/1.0'
          }
        });
        const reverseData = await reverseRes.json();
        
        if (reverseData.address) {
          cityName = reverseData.address.city || 
                     reverseData.address.town || 
                     reverseData.address.village || 
                     reverseData.address.municipality ||
                     reverseData.address.suburb ||
                     reverseData.address.county ||
                     'Unknown';
          countryName = reverseData.address.country || '';
          console.log(`Reverse geocoded to: ${cityName}, ${countryName}`);
        }
      } catch (e) {
        console.log('Reverse geocoding failed, using coordinates');
      }
    }

    // Fetch weather data from Open-Meteo
    const weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation,weather_code,surface_pressure,wind_speed_10m,wind_direction_10m&hourly=temperature_2m,weather_code,precipitation_probability&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max,sunrise,sunset,uv_index_max,wind_speed_10m_max&timezone=auto`;
    
    console.log(`Fetching weather: ${weatherUrl}`);
    const weatherRes = await fetch(weatherUrl);
    const weather = await weatherRes.json();

    if (weather.error) {
      throw new Error(weather.reason || 'Weather API error');
    }

    const current = weather.current;
    const hourly = weather.hourly;
    const daily = weather.daily;
    const isDay = current.is_day === 1;

    // Build response matching our WeatherData type
    const response = {
      current: {
        city: cityName,
        country: countryName,
        temp: Math.round(current.temperature_2m),
        feelsLike: Math.round(current.apparent_temperature),
        tempMin: Math.round(daily.temperature_2m_min[0]),
        tempMax: Math.round(daily.temperature_2m_max[0]),
        humidity: current.relative_humidity_2m,
        pressure: Math.round(current.surface_pressure),
        windSpeed: current.wind_speed_10m,
        windDeg: current.wind_direction_10m,
        visibility: 10000,
        condition: getWeatherCondition(current.weather_code, isDay),
        sunrise: new Date(daily.sunrise[0]).getTime() / 1000,
        sunset: new Date(daily.sunset[0]).getTime() / 1000,
        dt: Date.now() / 1000,
      },
      hourly: hourly.time.slice(0, 12).map((time: string, i: number) => ({
        dt: new Date(time).getTime() / 1000,
        temp: Math.round(hourly.temperature_2m[i]),
        condition: getWeatherCondition(hourly.weather_code[i], isDay),
        pop: (hourly.precipitation_probability[i] || 0) / 100,
      })),
      daily: daily.time.map((time: string, i: number) => ({
        dt: new Date(time).getTime() / 1000,
        tempMin: Math.round(daily.temperature_2m_min[i]),
        tempMax: Math.round(daily.temperature_2m_max[i]),
        condition: getWeatherCondition(daily.weather_code[i], true),
        pop: (daily.precipitation_probability_max[i] || 0) / 100,
        humidity: 60,
        windSpeed: Math.round(daily.wind_speed_10m_max[i]),
      })),
      airQuality: {
        aqi: 2,
        level: 'Good',
        color: '#7DD87D',
      },
      uvIndex: Math.round(daily.uv_index_max[0] || 0),
      rainfall: current.precipitation || 0,
    };

    console.log(`Weather response ready for ${cityName}`);
    return new Response(JSON.stringify(response), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });

  } catch (error: unknown) {
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    console.error('Weather API error:', errorMessage);
    return new Response(JSON.stringify({ error: errorMessage }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }
});
