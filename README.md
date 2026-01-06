# 🌤️ Weather Dashboard

A beautiful, modern weather dashboard built with React, TypeScript, and Tailwind CSS. Get real-time weather data for any city worldwide with stunning visualizations and an intuitive user interface.

![Weather Dashboard Preview](docs/screenshots/dashboard-preview.png)

## ✨ Features

- **Real-time Weather Data** - Powered by Open-Meteo free API
- **Geolocation Support** - Automatically detects your location (defaults to Johannesburg, South Africa)
- **City Search** - Search for weather in any city worldwide
- **Temperature Trends** - Interactive Recharts visualization for hourly and weekly temperature data
- **Hourly Forecast** - 24-hour weather predictions
- **7-Day Forecast** - Weekly weather outlook with high/low temperatures
- **Weather Details** - Humidity, wind speed, UV index, air quality, and more
- **Favorite Locations** - Save and quickly access your favorite cities
- **Responsive Design** - Beautiful on desktop, tablet, and mobile
- **Dark Theme** - Elegant purple-themed dark mode UI

## 📸 Screenshots

### Main Dashboard
![Main Dashboard](docs/screenshots/main-dashboard.png)
*Complete weather overview with current conditions, forecasts, and temperature charts*

### Temperature Trends
![Temperature Chart](docs/screenshots/temperature-chart.png)
*Interactive area chart showing hourly or weekly temperature trends*

### Mobile View
![Mobile View](docs/screenshots/mobile-view.png)
*Fully responsive design optimized for mobile devices*

## 🛠️ Tech Stack

| Technology | Purpose |
|------------|---------|
| ![React](https://img.shields.io/badge/React-18.3-61DAFB?logo=react&logoColor=white) | Frontend framework |
| ![TypeScript](https://img.shields.io/badge/TypeScript-5.0-3178C6?logo=typescript&logoColor=white) | Type safety |
| ![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4-06B6D4?logo=tailwindcss&logoColor=white) | Styling |
| ![Vite](https://img.shields.io/badge/Vite-5.0-646CFF?logo=vite&logoColor=white) | Build tool |
| ![Recharts](https://img.shields.io/badge/Recharts-2.15-22B5BF?logo=chart.js&logoColor=white) | Data visualization |
| ![Supabase](https://img.shields.io/badge/Supabase-Edge_Functions-3FCF8E?logo=supabase&logoColor=white) | Backend API |
| ![shadcn/ui](https://img.shields.io/badge/shadcn/ui-Components-000000?logo=shadcnui&logoColor=white) | UI components |

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ and npm

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/ntiyisopicasso/SkyEye.git
   cd weather-dashboard
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5173`

## 🏗️ Project Structure

```
weather-dashboard/
├── public/
│   ├── favicon.svg          # Weather-themed favicon
│   └── robots.txt
├── src/
│   ├── components/
│   │   ├── ui/               # shadcn/ui components
│   │   └── weather/          # Weather-specific components
│   │       ├── CurrentWeatherCard.tsx
│   │       ├── HourlyForecast.tsx
│   │       ├── WeeklyForecast.tsx
│   │       ├── TemperatureChart.tsx
│   │       ├── WeatherDetails.tsx
│   │       ├── WeatherDashboard.tsx
│   │       └── ...
│   ├── hooks/
│   │   └── useWeather.ts     # Weather data fetching hook
│   ├── types/
│   │   └── weather.ts        # TypeScript interfaces
│   └── pages/
│       └── Index.tsx
├── supabase/
│   └── functions/
│       └── get-weather/      # Edge function for API calls
└── ...
```

## 🌐 API

This project uses the **Open-Meteo API** - a free, open-source weather API that requires no API key.

### Endpoints Used

- **Geocoding**: City name to coordinates
- **Weather Forecast**: Current + hourly + daily data
- **Air Quality**: AQI and pollution levels

## 🎨 Design Features

- **Glassmorphism UI** - Modern glass-card effects with blur
- **Animated Star Field** - Dynamic background animation
- **Smooth Transitions** - Elegant hover and loading states
- **Custom Weather Icons** - Condition-based animated icons
- **Gradient Accents** - Purple-to-indigo color scheme

## 📱 Responsive Breakpoints

| Screen Size | Layout |
|-------------|--------|
| Mobile (<768px) | Single column stack |
| Tablet (768px-1024px) | Two column grid |
| Desktop (>1024px) | Three column dashboard |

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🙏 Acknowledgments

- [Open-Meteo](https://open-meteo.com/) for the free weather API
- [shadcn/ui](https://ui.shadcn.com/) for beautiful UI components
- [Recharts](https://recharts.org/) for data visualization
- [Lucide Icons](https://lucide.dev/) for icons

---

<p align="center">
  Made with ❤️ using React and TypeScript
</p>
